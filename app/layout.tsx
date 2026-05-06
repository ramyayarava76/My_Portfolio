import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import CustomCursor from '@/components/CustomCursor'
import ParticleField from '@/components/ParticleField'
import Preloader from '@/components/Preloader'
import ScrollProgress from '@/components/ScrollProgress'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const space = Montserrat({ subsets: ['latin'], variable: '--font-space', weight: ['400', '500', '600', '700', '800', '900'] })

export const metadata: Metadata = {
  title: 'Ramya Yarava | Network Engineer',
  description: 'Senior Network Engineer specializing in AWS, Azure, and enterprise security.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="font-body noise">
        <Preloader />
        <CustomCursor />
        <ParticleField />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  )
}
