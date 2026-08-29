"use client"

import { useEffect, useRef } from "react"

const vertex = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;
out vec3 vNormal;
out vec3 vWorld;
void main(){
  vec4 world = uModel * vec4(aPosition,1.0);
  vWorld = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uProjection * uView * world;
}`

const fragment = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vWorld;
uniform float uProgress;
out vec4 outColor;
void main(){
  vec3 n = normalize(vNormal);
  vec3 lightA = normalize(vec3(-0.5,0.8,1.0));
  vec3 lightB = normalize(vec3(0.8,-0.2,0.5));
  float d = max(dot(n,lightA),0.0)*0.75 + max(dot(n,lightB),0.0)*0.35;
  float edge = pow(1.0-max(dot(n,normalize(vec3(0.0,0.0,1.0))),0.0),2.0);
  vec3 base = mix(vec3(0.12,0.09,0.045), vec3(0.75,0.52,0.16), smoothstep(0.15,0.9,uProgress));
  vec3 color = base*(0.18+d) + vec3(0.25,0.16,0.05)*edge;
  outColor = vec4(color,1.0);
}`

function shader(gl: WebGL2RenderingContext, type: number, source: string) {
  const s = gl.createShader(type)!
  gl.shaderSource(s, source); gl.compileShader(s)
  return s
}

function program(gl: WebGL2RenderingContext) {
  const p = gl.createProgram()!
  gl.attachShader(p, shader(gl, gl.VERTEX_SHADER, vertex))
  gl.attachShader(p, shader(gl, gl.FRAGMENT_SHADER, fragment))
  gl.linkProgram(p)
  return p
}

function perspective(fov: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far)
  return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,(2*far*near)*nf,0])
}

function multiply(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16)
  for(let c=0;c<4;c++) for(let r=0;r<4;r++) o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]
  return o
}

function lookAt(eye:[number,number,number], target:[number,number,number]) {
  const z = normalize([eye[0]-target[0],eye[1]-target[1],eye[2]-target[2]])
  const x = normalize(cross([0,1,0],z)); const y = cross(z,x)
  return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])
}
function normalize(v:number[]){const l=Math.hypot(...v);return v.map(x=>x/l)}
function cross(a:number[],b:number[]){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a:number[],b:number[]){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}

export function WebGLScrollStage(){
  const canvasRef=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return
    const gl=canvas.getContext("webgl2",{antialias:true,alpha:true}); if(!gl) return
    const p=program(gl); gl.useProgram(p)
    const positions:number[]=[]; const normals:number[]=[]
    const faces=[
      [[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[0,0,1]],
      [[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1],[0,0,-1]],
      [[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1],[0,1,0]],
      [[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[0,-1,0]],
      [[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1],[1,0,0]],
      [[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,0,0]],
    ]
    for(const f of faces){const v=f.slice(0,4) as number[][]; const n=f[4] as number[]; for(const tri of [[0,1,2],[0,2,3]]) for(const i of tri){positions.push(...v[i]);normals.push(...n)}}
    const vb=gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER,vb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(positions),gl.STATIC_DRAW)
    const nb=gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER,nb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(normals),gl.STATIC_DRAW)
    const aPos=gl.getAttribLocation(p,"aPosition"),aNorm=gl.getAttribLocation(p,"aNormal")
    gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(aPos);gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0)
    gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.enableVertexAttribArray(aNorm);gl.vertexAttribPointer(aNorm,3,gl.FLOAT,false,0,0)
    const uM=gl.getUniformLocation(p,"uModel"),uV=gl.getUniformLocation(p,"uView"),uP=gl.getUniformLocation(p,"uProjection"),uProg=gl.getUniformLocation(p,"uProgress")
    let progress=0,target=0, raf=0
    const onScroll=()=>{const r=canvas.getBoundingClientRect(); target=Math.max(0,Math.min(1,(window.innerHeight*0.65-r.top)/(window.innerHeight*0.9))) }
    const resize=()=>{const d=Math.min(devicePixelRatio,2),w=canvas.clientWidth*d,h=canvas.clientHeight*d;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,canvas.width,canvas.height)}
    const render=()=>{progress+=(target-progress)*0.075; resize(); gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST)
      const z=6.5-progress*4.2, x=Math.sin(progress*Math.PI*1.15)*1.15, y=Math.sin(progress*Math.PI)*0.55
      const view=lookAt([x,y,z],[0,0,-1.0-progress*1.7]); const proj=perspective(Math.PI/3,canvas.width/canvas.height,.1,100)
      const rx=progress*Math.PI*1.55, ry=progress*Math.PI*2.2; const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry)
      const model=new Float32Array([cy,0,-sy,0,sx*sy,cx,sx*cy,0,cx*sy,-sx,cx*cy,0,0,0,0,1])
      gl.uniformMatrix4fv(uM,false,model);gl.uniformMatrix4fv(uV,false,view);gl.uniformMatrix4fv(uP,false,proj);gl.uniform1f(uProg,progress);gl.drawArrays(gl.TRIANGLES,0,36);raf=requestAnimationFrame(render)}
    window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",resize);onScroll();render();return()=>{cancelAnimationFrame(raf);window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",resize)}
  },[])
  return <section id="experiencia-3d" className="relative min-h-[240vh] overflow-hidden bg-[#050505] text-white"><div className="sticky top-0 h-screen overflow-hidden"><canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true"/><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(210,160,70,.14),transparent_30%),linear-gradient(180deg,rgba(0,0,0,.15),#050505)]"/><div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-6"><div className="max-w-xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/80">Fase 03 · WebGL</p><h2 className="font-heading text-5xl font-bold leading-[.95] tracking-tight sm:text-7xl">Agora o scroll controla a <span className="text-amber-300">câmera.</span></h2><p className="mt-7 max-w-lg text-base leading-7 text-white/60 sm:text-lg">Um objeto 3D real é renderizado no navegador. Enquanto você rola, a câmera avança, muda de posição e gira ao redor da cena.</p></div></div><div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-[10px] uppercase tracking-[.3em] text-white/35">Continue rolando · entre na cena</div></div></section>
}
