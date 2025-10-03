import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-white py-8 px-4 md:px-6">
    <div className="container mx-auto text-center">
      <p className="text-gray-400">
        © {new Date().getFullYear()} John Doe. All rights reserved.
      </p>
      <p className="text-gray-500 text-sm mt-2">
        Built with React & Tailwind CSS
      </p>
    </div>
  </footer>
);

export default Footer;
