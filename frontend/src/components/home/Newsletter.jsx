"use client";
import { useState } from "react";
import TitleDesc from "../common/TitleDesc";
import emailjs from '@emailjs/browser';

const Newsletter = () => {
  const [formData, setFormData] = useState({
    email: "",
    dateandtime: ""
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    const currentDateTime = new Date().toLocaleString();

    const dataToSend = {
      ...formData,
      timeanddate: currentDateTime,
    };

    emailjs
      .send(
        "service_7l13nso",
        "template_t7ef1sf",
        dataToSend,
        "GrZ58_cLqSNmMdzZK"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          setLoading(false);
          setFormData({
            email: "",
            timeanddate: "",
          });
        },
        () => {
          setLoading(false);
          alert("Failed to send message, please try again.");
        }
      );
  };

  return (
    <div className="pb-[5em] sm:pb-[7em] md:pb-[10em]">
      <TitleDesc
        title={"Newsletter"}
        description={"Get our latest offers and news in your email."}
      />

      <div className="mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-secondary mb-2 text-2xl font-semibold md:text-3xl">
          Sign up for <span className="text-primary">exclusive</span> education
          updates, insights, <span className="text-primary">offers</span> and{" "}
          <span className="text-primary">visa info!</span>
        </h1>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email Here!"
              value={formData.email}
              onChange={handleChange}
              className="focus:border-primary w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none sm:w-96"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className={`${loading ? 'opacity-60 cursor-not-allowed' : 'hover:text-primary hover:bg-transparent'
                } bg-primary rounded-md border px-8 py-2 font-semibold text-white transition-all`}
            >
              {loading ? "Submitting..." : "Join Us"}
            </button>

          </div>
        </form>

        <p className="mt-4 text-sm text-gray-600">
          Get regular Insight straight to your inbox from UniverQuest.
        </p>
      </div>
    </div>
  );
};
export default Newsletter;
