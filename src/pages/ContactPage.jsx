import React, { useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) {
      e.name = "Name is required";
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      e.email = "Valid email is required";
    }
    if (!form.message.trim()) {
      e.message = "Message cannot be empty";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submitted:", form);
      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 md:px-6 bg-white min-h-screen">
      <div className="container mx-auto max-w-2xl">
        <SectionTitle subtitle="Let's build something great together">
          Contact Me
        </SectionTitle>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8 space-y-6"
        >
          <Input
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Your full name"
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="your@email.com"
          />

          <Textarea
            label="Message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            error={errors.message}
            placeholder="Write your message..."
          />

          <Button type="submit" variant="primary" className="w-fit">
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
