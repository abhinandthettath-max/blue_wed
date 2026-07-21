"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export function RSVPCard() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className="rsvp-card scene-item" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span>Name</span>
          <input required name="name" placeholder="Your name" />
        </label>
        <label>
          <span>Guests</span>
          <select name="guests" defaultValue="2">
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
          </select>
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={4} placeholder="Leave a blessing" />
      </label>
      <motion.button
        whileTap={{ scale: 0.98 }}
        whileHover={{ y: -2 }}
        type="submit"
        className="luxury-button"
      >
        <Send size={17} />
        {sent ? "Blessing received" : "Send RSVP"}
      </motion.button>
    </form>
  );
}
