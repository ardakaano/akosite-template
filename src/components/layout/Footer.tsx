import Link from 'next/link'
import { Calendar } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-12 mt-16">
      <div className="container max-w-4xl mx-auto px-6 md:px-8">
        <div className="flex flex-col space-y-8">
          {/* Main footer content */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="text-sm text-neutral-500">
              © {new Date().getFullYear()} Your Name
            </div>
            
            <div className="flex items-center gap-8">
              <a 
                href="https://yourwebsite.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                yourwebsite.com
              </a>
              <a 
                href="https://cal.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                <span>Schedule a meeting</span>
              </a>
            </div>
          </div>

          {/* Privacy policy */}
          <div className="text-xs text-neutral-400 text-center border-t border-neutral-100 pt-6">
            By using this site, you agree to our{' '}
            <Link href="/privacypolicy" className="underline hover:text-neutral-600 transition-colors">privacy policy</Link>.
          </div>
          
          {/* Template attribution - DO NOT REMOVE */}
          <div className="text-xs text-neutral-300 text-center border-t border-neutral-100 pt-4">
            Template by{' '}
            <a 
              href="https://ardakaanozcan.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-neutral-500 transition-colors"
            >
              ardakaanozcan.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
} 