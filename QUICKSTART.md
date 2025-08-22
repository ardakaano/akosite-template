# Quick Start Guide

Get your personal portfolio up and running in minutes! 🚀

## ⚡ Super Quick Setup

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd personal-portfolio-template
npm install
```

### 2. Run the Setup Script
```bash
npm run setup
```
This interactive script will help you configure your portfolio with your personal information.

### 3. Start Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see your portfolio!

## 🎨 Quick Customization

### Update Your Information
Edit `template.config.js` to customize:
- Your name, title, and bio
- Social media links
- Brand colors
- SEO settings

### Add Your Projects
Update the projects section in `src/app/page.tsx`:
```tsx
<motion.a href="your-project-url">
  <div className="text-primary font-semibold">Your Project</div>
  <p>Project description</p>
</motion.a>
```

### Replace Images
Replace the favicon files in `public/`:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `apple-touch-icon.png`

## 🚀 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy! ✨

## 📝 What's Next?

- Read the full [README.md](README.md) for detailed documentation
- Check out [CONTRIBUTING.md](CONTRIBUTING.md) if you want to contribute
- Customize the design in `tailwind.config.ts`
- Add more pages in the `src/app/` directory

## 🆘 Need Help?

- Check the [README.md](README.md) for detailed instructions
- Open an issue on GitHub
- Review the [CONTRIBUTING.md](CONTRIBUTING.md) guide

---

**Happy building! 🎉**
