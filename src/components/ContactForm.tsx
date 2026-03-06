"use client";

import React, { useState, type ChangeEvent } from "react";

const EVENT_TYPE_OPTIONS = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Baby Shower",
  "Bar/Bat Mitzvah",
  "Bridal Shower",
  "Anniversary",
  "Holiday Party",
  "Other",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("https://formspree.io/f/placeholder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData(initialFormData);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClasses =
    "w-full border border-gold/20 bg-dark-deeper px-4 py-3 text-sm text-cream placeholder-cream/30 outline-none transition-colors duration-300 focus:border-gold";

  if (status === "success") {
    return (
      <div className="border border-gold/20 bg-dark p-12 text-center">
        <p className="mb-2 font-heading text-2xl text-gold">Thank You</p>
        <p className="text-sm text-cream/60">
          We&apos;ve received your inquiry and will be in touch within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs uppercase tracking-[0.2em] text-gold transition-opacity hover:opacity-70"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">Your Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your Name *"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">Email Address</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Email Address *"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="sr-only">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-eventType" className="sr-only">Event Type</label>
          <select
            id="contact-eventType"
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            required
            className={`${inputClasses} ${
              formData.eventType === "" ? "text-cream/30" : ""
            }`}
          >
            <option value="" disabled>
              Event Type *
            </option>
            {EVENT_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type} className="bg-dark-deeper text-cream">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-eventDate" className="sr-only">Event Date</label>
          <input
            id="contact-eventDate"
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            className={`${inputClasses} ${
              formData.eventDate === "" ? "text-cream/30" : ""
            }`}
            placeholder="Event Date"
          />
        </div>
        <div>
          <label htmlFor="contact-guestCount" className="sr-only">Estimated Guest Count</label>
          <input
            id="contact-guestCount"
            type="number"
            name="guestCount"
            placeholder="Estimated Guest Count"
            min="1"
            value={formData.guestCount}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">Tell us about your event</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell us about your event..."
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClasses} resize-none`}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-gold px-8 py-3 text-sm uppercase tracking-[0.2em] font-medium text-dark-deeper transition-all duration-300 hover:bg-gold-dark disabled:opacity-50"
      >
        {status === "submitting" ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
