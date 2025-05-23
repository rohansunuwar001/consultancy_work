"use client";

import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

const JoinUsForm = () => {
    const [isClient, setIsClient] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        contact: "",
        address: "",
        address2: "",
        city: "",
        state: "",
        country: "",
        appointment: "",
        timeanddate: "",
        termsAccepted: false,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setIsClient(true);

        const script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js?onload=onloadCallback&render=explicit";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);

        window.onloadCallback = () => {
            if (window.grecaptcha) {
                window.grecaptcha.render("recaptcha-container", {
                    sitekey: "6LdifkIrAAAAANu1cacXyIo9mK355fkdeXOkMr28",
                });
            }
        };
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!window.grecaptcha) {
            alert("reCAPTCHA not loaded. Please wait or refresh the page.");
            return;
        }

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
                "service_8z3zewo",
                "template_t7ef1sf",
                dataToSend,
                "GrZ58_cLqSNmMdzZK"
            )
            .then(
                (response) => {
                    console.log("SUCCESS!", response.status, response.text);
                    alert("Message sent successfully!");
                    setLoading(false);
                    setFormData({
                        name: "",
                        email: "",
                        contact: "",
                        address: "",
                        address2: "",
                        city: "",
                        state: "",
                        country: "",
                        appointment: "",
                        timeanddate: "",
                        termsAccepted: false,
                    });
                    if (isClient && window.grecaptcha) {
                        window.grecaptcha.reset();
                    }
                },
                (error) => {
                    console.error("FAILED...", error);
                    alert("Failed to send message, please try again.");
                    setLoading(false);
                }
            );
    };

    return (
        <div className="w-full xl:w-[669px] h-full mb-40 mt-12 bg-transparent">
            <div className="mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-slate-500 shadow-md w-full">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name, Email, Contact */}
                    {["name", "email", "contact"].map((field, idx) => (
                        <div key={idx} className="flex flex-col">
                            <label htmlFor={field} className="text-gray-700 font-semibold mb-1 capitalize">
                                {field === "contact" ? "Contact Number" : field === "name" ? "Full Name" : "Email Address"} <span className="text-red-600">*</span>
                            </label>
                            <input
                                type={field === "email" ? "email" : "text"}
                                name={field}
                                id={field}
                                required
                                placeholder={`Enter your ${field}`}
                                value={formData[field]}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
                            />
                        </div>
                    ))}

                    {/* Address fields */}
                    {["address", "address2", "city", "state", "country", "appointment"].map((field, idx) => (
                        <div key={idx} className="flex flex-col">
                            <label htmlFor={field} className="text-gray-700 font-semibold mb-1 capitalize">
                                {field === "address2" ? "Street Address 2 (Optional)" :
                                 field === "appointment" ? "Appointment (Date & Time)" :
                                 field === "state" ? "State/Region/Province" :
                                 field.charAt(0).toUpperCase() + field.slice(1)}
                            </label>
                            <input
                                type="text"
                                name={field}
                                id={field}
                                placeholder={`Enter your ${field}`}
                                value={formData[field]}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#284B63]"
                            />
                        </div>
                    ))}

                    {/* reCAPTCHA */}
                    <div className="flex flex-col">
                        {isClient && (
                            <div
                                className="w-full max-w-full overflow-hidden"
                                style={{
                                    transform: "scale(0.9)",
                                    transformOrigin: "0 0"
                                }}
                            >
                                <div id="recaptcha-container"></div>
                            </div>
                        )}
                    </div>

                    {/* Terms and conditions */}
                    <div className="flex items-start gap-2">
                        <input
                            type="checkbox"
                            name="termsAccepted"
                            id="termsAccepted"
                            checked={formData.termsAccepted}
                            onChange={handleChange}
                            className="mt-1"
                            required
                        />
                        <label htmlFor="termsAccepted" className="text-gray-700 font-semibold">
                            I agree to the terms and conditions.
                        </label>
                    </div>

                    {/* Submit */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#fb5607] hover:bg-[#e14e05] transition-colors text-white py-2 px-4 rounded-md font-semibold disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Send Application"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default JoinUsForm;
