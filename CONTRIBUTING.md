# Contributing to Personal Portfolio Template

Thank you for your interest in contributing to the Personal Portfolio Template! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

If you find a bug or have a feature request, please:

1. Check if the issue has already been reported
2. Create a new issue with a clear title and description
3. Include steps to reproduce the issue (if applicable)
4. Add screenshots or GIFs if relevant

### Suggesting Features

We welcome feature suggestions! When suggesting a feature:

1. Explain the problem you're trying to solve
2. Describe your proposed solution
3. Consider the impact on existing users
4. Provide examples or mockups if possible

### Submitting Pull Requests

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes**:
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation if needed
4. **Test your changes**: Run `npm run dev` and test locally
5. **Commit your changes**: Use clear, descriptive commit messages
6. **Push to your fork**: `git push origin feature/your-feature-name`
7. **Create a Pull Request**: Provide a clear description of your changes

## 📋 Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing code formatting (Prettier is configured)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

### File Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
└── lib/                  # Utilities and configs
```

### Testing

- Test your changes in different browsers
- Ensure responsive design works on mobile devices
- Check accessibility (keyboard navigation, screen readers)
- Verify performance impact

## 🎨 Design Guidelines

### Colors and Branding

- Maintain consistency with the existing design system
- Use the primary color (`#ea580c`) appropriately
- Ensure sufficient contrast for accessibility
- Consider dark mode compatibility

### Typography

- Use the existing font stack
- Maintain proper hierarchy
- Ensure readability across devices

### Animations

- Keep animations subtle and purposeful
- Use Framer Motion for complex animations
- Consider reduced motion preferences

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/personal-portfolio-template.git
   cd personal-portfolio-template
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Make your changes** and test locally

## 📝 Documentation

When contributing, please:

- Update README.md if you add new features
- Add comments to complex code
- Update the template configuration if needed
- Document any new environment variables

## 🐛 Bug Reports

When reporting bugs, please include:

- **Environment**: OS, browser, Node.js version
- **Steps to reproduce**: Clear, step-by-step instructions
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable

## ✨ Feature Requests

When requesting features, please include:

- **Problem description**: What problem does this solve?
- **Proposed solution**: How should it work?
- **Use cases**: Who would benefit from this?
- **Mockups**: Visual examples if applicable

## 📞 Questions?

If you have questions about contributing:

1. Check the existing issues and discussions
2. Create a new issue with the "question" label
3. Join our community discussions

## 🙏 Thank You

Thank you for contributing to make this template better for everyone! Your contributions help developers create amazing portfolios.

---

**Happy coding! 🚀**
