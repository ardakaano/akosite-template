import './globals.css'
import type { Metadata } from 'next'
import { Footer } from '@/components/layout/Footer'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your professional title and what you do',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ea580c" />

      </head>
      <body className="min-h-screen flex flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Konami Code Easter Egg
              let keys = [];
              const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
              
              window.addEventListener('keydown', (e) => {
                keys.push(e.key);
                keys = keys.slice(-10); // Keep only the last 10 keys
                
                if (keys.join(',') === konamiCode.join(',')) {
                  // Create sandwich animation
                  const sandwich = document.createElement('div');
                  sandwich.innerHTML = '🥪';
                  sandwich.style.position = 'fixed';
                  sandwich.style.fontSize = '50px';
                  sandwich.style.left = '50%';
                  sandwich.style.top = '0';
                  sandwich.style.transform = 'translateX(-50%)';
                  sandwich.style.zIndex = '9999';
                  sandwich.style.transition = 'top 3s ease-in';
                  document.body.appendChild(sandwich);
                  
                  // Add message
                  const message = document.createElement('div');
                  message.innerHTML = 'easter egg unlocked!';
                  message.style.position = 'fixed';
                  message.style.left = '50%';
                  message.style.bottom = '20px';
                  message.style.transform = 'translateX(-50%)';
                  message.style.padding = '10px 20px';
                  message.style.background = '#ea580c';
                  message.style.color = 'white';
                  message.style.borderRadius = '4px';
                  message.style.zIndex = '9999';
                  message.style.fontFamily = 'Helvetica, sans-serif';
                  message.style.textTransform = 'lowercase';
                  document.body.appendChild(message);
                  
                  // Animate sandwich falling
                  setTimeout(() => {
                    sandwich.style.top = '100vh';
                  }, 100);
                  
                  // Remove elements after animation
                  setTimeout(() => {
                    document.body.removeChild(sandwich);
                    document.body.removeChild(message);
                  }, 3500);
                }
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
