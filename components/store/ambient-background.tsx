"use client"

/**
 * Fixed, decorative gradient-mesh backdrop used behind every section.
 * The soft, slowly-drifting color fields are what makes the glass panels
 * placed on top of them read as "liquid glass" instead of flat gray boxes.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div
        className="animate-drift absolute -top-40 left-[-10%] h-[560px] w-[560px] rounded-full opacity-60 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.8 0.15 83 / 45%), transparent 70%)",
        }}
      />
      <div
        className="animate-drift-reverse absolute top-1/3 right-[-15%] h-[620px] w-[620px] rounded-full opacity-50 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 70% 40%, oklch(0.75 0.16 155 / 35%), transparent 70%)",
        }}
      />
      <div
        className="animate-drift absolute bottom-[-20%] left-1/4 h-[500px] w-[500px] rounded-full opacity-40 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.4 0.05 260 / 60%), transparent 70%)",
        }}
      />
      <div className="noise-overlay absolute inset-0 opacity-[0.03]" />
    </div>
  )
}
