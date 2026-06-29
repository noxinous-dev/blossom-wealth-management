"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-light-gray p-8 text-center">
        <p className="text-charcoal font-display text-xl mb-2">Thank you!</p>
        <p className="text-charcoal/70 text-sm">
          We will contact you to schedule a session at your convenience.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-primary resize-y"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary-dark text-white text-sm uppercase tracking-wider py-3 transition-colors"
      >
        Submit
      </button>
    </form>
  );
}
