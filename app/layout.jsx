
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import ClientWrapper from '@/components/ClientWrapper'

// Fonts
const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata = {
  title: 'Gulfood Expo 2025 - AI-Powered Experience',
  description: 'AI-powered matchmaking platform for Gulfood Expo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} bg-white text-gray-900`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  )
}
