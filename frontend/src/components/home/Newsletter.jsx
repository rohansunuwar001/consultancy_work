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
              placeholder="Enter Your Email Here!"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="focus:border-primary w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none sm:w-96"
              required
            />
            <button
              type="submit"
              className="bg-primary hover:text-primary cursor-pointer rounded-md border px-8 py-2 font-semibold text-white transition-all hover:bg-transparent"
            >
              Join Us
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
