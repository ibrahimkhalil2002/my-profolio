import React from "react";

export default function Footer() {
  return (
    <footer className="text-center py-6 border-t border-gray-300 dark:border-gray-700 mt-10">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} | Made with ❤️ by <span className="text-[var(--accent)]">You</span>
      </p>
    </footer>
  );
}
