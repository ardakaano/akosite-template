#!/usr/bin/env node

/**
 * Portfolio Template Setup Script
 * 
 * This script helps you quickly configure your portfolio template
 * with your personal information.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setup() {
  console.log('🎨 Portfolio Template Setup\n');
  console.log('Let\'s configure your portfolio with your information.\n');

  try {
    // Get personal information
    const name = await question('What\'s your name? ');
    const title = await question('What\'s your professional title? ');
    const company = await question('Where do you work? (or "Freelancer" if applicable) ');
    const email = await question('What\'s your email address? ');
    const bio = await question('Brief bio about yourself: ');

    // Get social links
    const linkedin = await question('LinkedIn profile URL (or press Enter to skip): ');
    const github = await question('GitHub profile URL (or press Enter to skip): ');
    const twitter = await question('Twitter profile URL (or press Enter to skip): ');
    const calendar = await question('Calendar booking URL (or press Enter to skip): ');

    // Get branding preferences
    const primaryColor = await question('Primary brand color (hex code, default: #ea580c): ') || '#ea580c';
    const websiteUrl = await question('Your website URL (or press Enter to skip): ');

    // Update template config
    const configPath = path.join(__dirname, '..', 'template.config.js');
    let configContent = fs.readFileSync(configPath, 'utf8');

    // Replace placeholder values
    configContent = configContent.replace(/name: "Your Name"/, `name: "${name}"`);
    configContent = configContent.replace(/title: "Your Title"/, `title: "${title}"`);
    configContent = configContent.replace(/company: "Your Company"/, `company: "${company}"`);
    configContent = configContent.replace(/email: "your@email.com"/, `email: "${email}"`);
    configContent = configContent.replace(/bio: "A brief description about yourself and what you do."/, `bio: "${bio}"`);
    configContent = configContent.replace(/primaryColor: "#ea580c"/, `primaryColor: "${primaryColor}"`);
    
    if (linkedin) {
      configContent = configContent.replace(/linkedin: "https:\/\/linkedin\.com\/in\/yourprofile"/, `linkedin: "${linkedin}"`);
    }
    if (github) {
      configContent = configContent.replace(/github: "https:\/\/github\.com\/yourusername"/, `github: "${github}"`);
    }
    if (twitter) {
      configContent = configContent.replace(/twitter: "https:\/\/twitter\.com\/yourusername"/, `twitter: "${twitter}"`);
    }
    if (calendar) {
      configContent = configContent.replace(/calendar: "https:\/\/cal\.com\/yourusername"/, `calendar: "${calendar}"`);
    }
    if (websiteUrl) {
      configContent = configContent.replace(/url: "https:\/\/yourdomain\.com"/, `url: "${websiteUrl}"`);
    }

    fs.writeFileSync(configPath, configContent);

    // Update package.json
    const packagePath = path.join(__dirname, '..', 'package.json');
    let packageContent = fs.readFileSync(packagePath, 'utf8');
    packageContent = packageContent.replace(/"author": "Your Name"/, `"author": "${name}"`);
    fs.writeFileSync(packagePath, packageContent);

    console.log('\n✅ Setup complete!');
    console.log('\nNext steps:');
    console.log('1. Review and edit the template.config.js file');
    console.log('2. Update your projects in src/app/page.tsx');
    console.log('3. Replace favicon files in the public/ directory');
    console.log('4. Run "npm run dev" to start development');
    console.log('\nHappy coding! 🚀');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    rl.close();
  }
}

setup();
