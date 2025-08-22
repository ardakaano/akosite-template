import Link from 'next/link'
import { Button } from '../ui/Button'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center px-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="text-lg font-bold">
              Basic Page
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <a
              href="https://github.com"
              className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mr-2">📦</span> GitHub
            </a>
            <a
              href="https://ardakaanozcan.com"
              className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mr-2">🔗</span> Example Site
            </a>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Add search or other elements here */}
          </div>
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
              <a href="mailto:hey@ardakaanozcan.com" className="flex items-center">
                <span className="mr-2">✉️</span> Contact
              </a>
            </Button>
            <Button size="sm" asChild className="font-medium">
              <a href="https://buymeacoffee.com/ardakaanozcan" target="_blank" rel="noopener noreferrer" className="flex items-center">
                <span className="mr-2">☕️</span> Support
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </nav>
  )
} 