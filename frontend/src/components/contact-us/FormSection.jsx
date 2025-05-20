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
        "service_xgeecyn",
        "template_nqbk0xk",
        dataToSend,
        "BMG0TJsnL5hoh9nKD"
      )
      .then(
        () => {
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
        () => {
          alert("Failed to send message, please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="w-full xl:w-[669px] h-[880px] mt-12 bg-transparent">
      <div className=" mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-slate-500 shadow-md w-full">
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
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Address */}
          <div className="flex flex-col">
            <label htmlFor="address" className="text-gray-700 font-semibold mb-1">
              Address
               {/* <span className="text-red-600">*</span> */}
            </label>
            <input
              type="text"
              name="address"
              id="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col">
            <label htmlFor="message" className="text-gray-700 font-semibold mb-1">
              Message 
              {/* <span className="text-red-600">*</span> */}
            </label>
            <textarea
              rows="4"
              name="message"
              id="message"
              // required
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63] "
            />
          </div>

          <div className="flex flex-col">

          {isClient && (
            <div
            className="w-full max-w-full overflow-hidden"
            style={{
              transform: "scale(0.9)",
              transformOrigin: "0 0"
            }}
            >
              <div className="g-recaptcha" data-sitekey="6LdSpz8rAAAAAHDWM72Nca7lFo26RIjHGpnqU_S5"></div>
            </div>
          )}

          </div>



          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#fb5607] hover:bg-[#e14e05] transition-colors text-white py-2 px-4 rounded-md font-semibold disabled:opacity-50"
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
