"use client";

import React, { useEffect, useState } from "react";
import emailjs from '@emailjs/browser';

const FormSection = () => {
  const [isClient, setIsClient] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    message: "",
    timeanddate: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsClient(true);

    // Load reCAPTCHA script
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recaptchaResponse = window.grecaptcha.getResponse();
    if (!recaptchaResponse) {
      alert("Please complete the reCAPTCHA");
      return;
    }

    setLoading(true);

    const currentDateTime = new Date().toLocaleString();

    const dataToSend = {
      ...formData,
      timeanddate: currentDateTime,
    };

    emailjs
      .send(
        "service_xgeecyn",    // Replace with your EmailJS Service ID
        "template_nqbk0xk",   // Replace with your EmailJS Template ID
        dataToSend,
        "BMG0TJsnL5hoh9nKD"   // Replace with your EmailJS Public Key
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          setLoading(false);
          setFormData({
            name: "",
            email: "",
            contact: "",
            address: "",
            message: "",
            timeanddate: "",
          });
          if (isClient && window.grecaptcha) {
            window.grecaptcha.reset();
          }
        },
        (error) => {
          alert("Failed to send message, please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="w-full">
      <div className="bg-white p-6 rounded-lg shadow-md w-full">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="flex flex-col">
            <label htmlFor="fullname" className="text-gray-700 font-semibold mb-1">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="fullname"
              required
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Email Address */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-700 font-semibold mb-1">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Contact */}
          <div className="flex flex-col">
            <label htmlFor="contact" className="text-gray-700 font-semibold mb-1">
              Contact <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="contact"
              id="contact"
              required
              placeholder="Enter your mobile number"
              value={formData.contact}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Address */}
          <div className="flex flex-col">
            <label htmlFor="address" className="text-gray-700 font-semibold mb-1">
              Address
            </label>
            <input
              type="text"
              name="address"
              id="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col">
            <label htmlFor="message" className="text-gray-700 font-semibold mb-1">
              Message
            </label>
            <textarea
              rows="4"
              name="message"
              id="message"
              required
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* reCAPTCHA */}
          {isClient && (
            <div className="g-recaptcha" data-sitekey="6LdSpz8rAAAAAHDWM72Nca7lFo26RIjHGpnqU_S5"></div>
          )}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#fb5607] transition-colors text-white py-2 px-4 rounded-md font-semibold disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormSection;
