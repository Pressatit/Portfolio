import React, { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";
import emailjs from "@emailjs/browser";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.currentTarget,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(() => {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Oops! Something went wrong. Please try again.");
      });
  };

  return (
    <section
  id="contact"
  className="min-h-screen bg-[#111111] flex items-center justify-center py-24"
>
  <RevealOnScroll>
    <div className="px-6 max-w-lg w-full">
      <h2 className="text-3xl font-semibold mb-10 text-[#E5E5E5] text-center tracking-tight">
        Get In Touch
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          placeholder="Name"
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-md px-4 py-3 text-[#E5E5E5] placeholder-[#6E6E6E] focus:outline-none focus:border-[#3A3A3A] transition duration-300"
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />

        <input
          type="email"
          name="email"
          required
          value={formData.email}
          placeholder="example@email.com"
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-md px-4 py-3 text-[#E5E5E5] placeholder-[#6E6E6E] focus:outline-none focus:border-[#3A3A3A] transition duration-300"
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <textarea
          name="message"
          rows={5}
          required
          value={formData.message}
          placeholder="Your Message"
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-md px-4 py-3 text-[#E5E5E5] placeholder-[#6E6E6E] focus:outline-none focus:border-[#3A3A3A] transition duration-300 resize-none"
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />

        <button
          type="submit"
          className="w-full bg-[#E5E5E5] text-black py-3 rounded-md font-medium transition duration-300 hover:bg-[#D4D4D4]"
        >
          Send Message
        </button>
      </form>
    </div>
  </RevealOnScroll>
</section>
  );
};

export default Contact;
