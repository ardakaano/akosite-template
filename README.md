# Personal Portfolio Template

A modern, responsive personal portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for developers, designers, and creators who want to showcase their work with a clean, professional design.

## ✨ Features

- **Modern Design**: Clean, minimalist design with smooth animations
- **Responsive**: Fully responsive across all devices
- **Fast Performance**: Built with Next.js 13+ for optimal performance
- **TypeScript**: Full TypeScript support for better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Smooth animations and transitions
- **SEO Optimized**: Built-in SEO features and meta tags
- **Dark Mode Ready**: Easy to implement dark mode
- **Analytics Ready**: Vercel Analytics integration
- **Customizable**: Easy to customize colors, content, and styling

## 🚀 Quick Start

> **Want to get started quickly?** Check out our [Quick Start Guide](QUICKSTART.md) for a streamlined setup process!

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the template**
   ```bash
   git clone <your-repo-url>
   cd your-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the setup script (recommended)**
   ```bash
   npm run setup
   ```
   This interactive script will help you configure your portfolio with your personal information.

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── [other-pages]/     # Additional pages
├── components/            # Reusable components
│   ├── layout/           # Layout components (Header, Footer, etc.)
│   └── ui/               # UI components (Button, Card, etc.)
└── lib/                  # Utility functions and configurations
```

## 🎨 Customization

### 1. Personal Information

Update your personal information in `src/app/page.tsx`:

```tsx
// Update these sections
<h1>Your Name</h1>
<p>Your Title @ Company</p>

// Update social links
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
<a href="mailto:your@email.com">Email</a>
```

### 2. Colors and Branding

Customize colors in `tailwind.config.ts`:

```ts
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ea580c', // Your brand color
          // Add more color variations
        }
      }
    }
  }
}
```

### 3. Projects and Work

Update the projects section in `src/app/page.tsx`:

```tsx
// Add your projects
<motion.a href="your-project-url">
  <div className="text-primary font-semibold">Your Project</div>
  <p>Project description</p>
</motion.a>
```

### 4. Meta Information

Update SEO meta tags in `src/app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your professional description',
  // Update other meta tags
}
```

### 5. Favicon and Icons

Replace the favicon files in the `public/` directory:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `apple-touch-icon.png`
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

The template works with any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🎯 Features Overview

The template includes modern components, smooth animations, and responsive design that works across all devices!

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🛠️ Tech Stack

- **Framework**: [Next.js 13+](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 📝 License

This template is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the template, please open an issue on GitHub.

---

**Made with ❤️ by [Your Name]**
