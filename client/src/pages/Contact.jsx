// src/pages/Contact.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

// ✅ Zod Schema for validation
const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(13, "Name cannot exceed 50 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
  message: z
    .string()
    .min(1, "Message is required")
    .max(500, "Message cannot exceed 500 characters"),
});

export const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data) => {
    console.log("Form Submitted ✅", data);
    alert("Message sent successfully!");
  };

  return (
    <div className="main-content-page">
      <div className="container">
        <h2 className="page-title">Contact Us</h2>
        <p className="page-description">
          We'd love to hear from you! Whether you have a question about our
          products, need assistance with an order, or just want to give us
          feedback, feel free to reach out.
        </p>
        <div className="contact-info">
          <p>
            <strong>Email:</strong> support@ZappyMart.com
          </p>
          <p>
            <strong>Phone:</strong> +1 (555) 123-4567
          </p>
          <p>
            <strong>Address:</strong> 123 E-commerce Street, Digital City, WEB
            98765
          </p>
        </div>
        <div className="contact-form-wrapper">
          <h3 className="form-title">Send us a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label htmlFor="name">Full Name:</label>
              <input
                type="text"
                id="name"
                {...register("name")}
                className={errors.name ? "error-input" : ""}
              />
              {errors.name && (
                <span style={{ color: "red" }}>{errors.name.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email:</label>
              <input
                type="email"
                id="email"
                {...register("email")}
                className={errors.email ? "error-input" : ""}
              />
              {errors.email && (
                <span style={{ color: "red" }}>{errors.email.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message:</label>
              <textarea
                id="message"
                rows="5"
                {...register("message")}
                className={errors.message ? "error-input" : ""}
              ></textarea>
              {errors.message && (
                <span style={{ color: "red" }}>{errors.message.message}</span>
              )}
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
