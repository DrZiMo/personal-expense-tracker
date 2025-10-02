import type { Metadata } from 'next'
import './globals.css'
import Header from '../components/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/AppSidebar'

export const metadata: Metadata = {
  title: 'Personal Expense Tracker',
  description: 'Track your daily expenses',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`antialiased`}>
        <SidebarProvider>
          <div className='flex h-screen w-full'>
            <AppSidebar />
            <div className='flex-1'>
              <Header />
              <main>{children}</main>
            </div>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
