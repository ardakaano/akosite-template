import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-3xl">
      <article className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Privacy Policy</h1>
        <p className="text-gray-500 text-center text-sm mb-12"><em>Last updated: January 2024</em></p>

        <h2 className="text-lg font-semibold mb-4">1. Lorem Ipsum</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>

        <h2 className="text-lg font-semibold mb-4">2. Dolor Sit Amet</h2>
        <ul className="list-disc pl-5 space-y-1 mb-8 text-gray-700 dark:text-gray-300">
          <li>Consectetur adipiscing elit</li>
          <li>Sed do eiusmod tempor</li>
          <li>Ut labore et dolore magna</li>
        </ul>

        <h2 className="text-lg font-semibold mb-4">3. Consectetur Adipiscing</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-8">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>

        <h2 className="text-lg font-semibold mb-4">4. Contact Information</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-12">
          For questions about this privacy policy, please contact us at <a href="mailto:your@email.com" className="underline">your@email.com</a>.
        </p>

        <p className="text-center text-gray-600 text-sm">By using this website, you agree to the terms outlined in this privacy policy.</p>
      </article>
    </div>
  );
} 