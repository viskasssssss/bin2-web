import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import './bin2.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'bin2 — Simple, safe binary serialization for Rust',
  description:
    'bin2 is a lightweight, dependency-free Rust library for binary serialization: Writer, Reader and #[derive(BinRepr)], built on std only.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/bin2-icon.svg', type: 'image/svg+xml' },
      { url: '/bin2-icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/bin2-icon-32.png',
    apple: '/bin2-apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0d11' },
    { media: '(prefers-color-scheme: light)', color: '#f5f7fa' },
  ],
}

const themeInit = `(function(){var root=document.documentElement;try{var saved=localStorage.getItem('bin2-theme');if(saved==='light'||saved==='dark')root.dataset.theme=saved}catch(e){}root.classList.add('js')})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable} suppressHydrationWarning>
      <body>
        <Script id="bin2-theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
