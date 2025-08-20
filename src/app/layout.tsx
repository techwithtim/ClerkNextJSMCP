import { type Metadata } from 'next'
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bookmark Manager - Organize Your Links',
  description: 'A secure bookmark manager built with Next.js and Clerk authentication. Save, organize, and search your favorite links with tags and notes.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <header className="header">
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>
                Bookmark Manager
              </h1>
            </div>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <SignedOut>
                <SignInButton />
                <SignUpButton>
                  <button className="btn btn-primary">
                    Sign Up
                  </button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </header>
          <main className="main">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}