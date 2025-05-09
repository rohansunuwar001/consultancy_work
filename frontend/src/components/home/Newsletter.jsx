"use client";
import { useState } from "react";
import TitleDesc from "../common/TitleDesc";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Email submitted:", email);
  };

  return (
    <div>
      <TitleDesc
        title={"Newsletter"}
        description={"Get our latest offers and news in your email."}
      />

      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-2xl md:text-3xl font-semibold text-secondary mb-2">
          Sign up for <span className="text-primary">exclusive</span> education
          updates, insights, <span className="text-primary">offers</span> and{" "}
          <span className="text-primary">visa info!</span>
        </h1>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Enter Your Email Here!"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-96 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:border-primary"
              required
            />
            <button
              type="submit"
              className="bg-primary text-white px-8 py-2 cursor-pointer rounded-md hover:bg-transparent hover:text-primary  transition-all border font-semibold"
            >
              Join Us
            </button>
          </div>
        </form>

        <p className="text-gray-600 mt-4 text-sm">
          Get regular Insight straight to your inbox from UniverQuest.
        </p>
      </div>
    </div>
  );
};
export default Newsletter;
