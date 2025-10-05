import React from "react";

export default function Contact({ accent }) {
  return (
    <section className="text-center space-y-4">
      <h3 className="text-3xl font-bold" style={{ color: accent }}>
        Contact Me
      </h3>
      <form className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-2 rounded-md border dark:bg-gray-800"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-2 rounded-md border dark:bg-gray-800"
        />
        <textarea
          placeholder="Your Message"
          className="w-full px-4 py-2 rounded-md border dark:bg-gray-800"
        ></textarea>
        <button
          type="submit"
          className="px-6 py-2 bg-[var(--accent)] text-white rounded-lg font-semibold"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
