import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const description =
  'Arvind Kumar builds interactive web projects and evaluation tools, with a focus on real data and clear results. Selected work: flight SQL evals, a refund safety console, a weekend planner, and a multiplayer strategy game.'

export const metadata: Metadata = {
  title: 'Arvind Kumar — Selected Work',
  description,
  applicationName: 'Arvind Kumar — Selected Work',
  authors: [{ name: 'Arvind Kumar', url: 'https://github.com/Arvind-Giri01' }],
  keywords: [
    'Arvind Kumar',
    'developer portfolio',
    'evaluation tools',
    'LLM evals',
    'web apps',
    'multiplayer game',
  ],
  openGraph: {
    title: 'Arvind Kumar — Selected Work',
    description,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Arvind Kumar — Selected Work',
    description,
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3efe7' },
    { media: '(prefers-color-scheme: dark)', color: '#141311' },
  ],
}

const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
