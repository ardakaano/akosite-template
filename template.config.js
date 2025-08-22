/**
 * Template Configuration
 * 
 * This file contains all the customizable settings for your portfolio.
 * Update these values to personalize your portfolio.
 */

module.exports = {
  // Personal Information
  personal: {
    name: "Your Name",
    title: "Your Title",
    company: "Your Company",
    email: "your@email.com",
    location: "Your Location",
    bio: "A brief description about yourself and what you do.",
  },

  // Social Links
  social: {
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    twitter: "https://twitter.com/yourusername",
    instagram: "https://instagram.com/yourusername",
    calendar: "https://cal.com/yourusername",
  },

  // Branding
  branding: {
    primaryColor: "#ea580c",
    secondaryColor: "#f3f4f6",
    accentColor: "#3b82f6",
  },

  // SEO
  seo: {
    title: "Your Name - Portfolio",
    description: "Personal portfolio showcasing my work, projects, and experience.",
    keywords: ["portfolio", "developer", "designer", "your-keywords"],
    author: "Your Name",
    url: "https://yourdomain.com",
  },

  // Analytics
  analytics: {
    enabled: true,
    vercelAnalytics: true,
    googleAnalytics: "", // Add your GA tracking ID if needed
  },

  // Features
  features: {
    darkMode: false, // Set to true to enable dark mode
    animations: true,
    easterEggs: true, // Fun interactive elements
  },

  // Sections to show/hide
  sections: {
    hero: true,
    about: true,
    work: true,
    projects: true,
    contact: true,
  },
};
