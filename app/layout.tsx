import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Inter } from 'next/font/google'
import { AmbientBackground } from '@/components/store/ambient-background'
import { SmoothScroll } from '@/components/store/smooth-scroll'
import { ScrollProgress } from '@/components/store/scroll-progress'
import './globals.css'

const _manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

const _inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Sua Vitrine | Produtos selecionados em um só lugar',
  description:
    'Explore produtos físicos e digitais em uma única vitrine. Veja detalhes, preços cadastrados e siga para a plataforma oficial responsável pela compra.',
  generator: 'v0.app',
  icons: { icon: '/icon.svg' },

}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#171a21' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`dark ${_manrope.variable} ${_inter.variable} bg-background`}>
      <body className="antialiased font-sans">
        <AmbientBackground />
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
