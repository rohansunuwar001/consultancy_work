import { ArrowRight, Copyright, Mail, Phone } from "lucide-react";
import Link from "next/link";
import Buttons from "@/components/common/ButtonHoverOrange";
import LinkHover from "./LinkHover";

function Footer() {
  const date = new Date().getFullYear();

  return (
    <footer>
      <div className="relative z-20 mx-auto max-w-[1900px] border-1 border-[rgb(255,211,190)] bg-[rgb(255,211,190)]">
        <div className="border-primary absolute bottom-full left-1/2 z-20 flex h-[15%] w-[80%] -translate-x-1/2 translate-y-1/2 flex-col items-center justify-center gap-1 rounded-lg border-1 bg-white px-[2em] py-[1em] text-[1rem] font-bold md:h-[45%] md:w-[85%]">
          <p className="text-center text-[.8rem] md:text-[3rem]">
            Your Journey To <span className="text-primary">Success</span> Begins
            With Us!
          </p>
          <Buttons text="Contact Us Now"></Buttons>
        </div>
        <div className="mt-[10%] pt-[3rem] md:flex md:justify-around md:pt-[5rem]">
          <div className="space-y-1 px-[1rem] md:w-[26.68em]">
            <p className="text-[0.875rem] md:text-[1.5rem]">UniverQuest</p>
            <p className="text-[1rem]">
              UniverQuest has helped thousands of students secure admissions in
              top universities worldwide with expert counseling for Indian and
              international education.
            </p>
            <Buttons text="Learn More" />
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center p-[1rem]">
            <p className="font-semibold md:text-[1.5rem]">Who Are We</p>
            <nav className="mt-[1em]">
              <ul className="space-y-1 text-center text-[1rem] md:text-start md:text-[1rem]">
                <li>
                  <LinkHover href="#" label="Introduction" />
                </li>
                <li>
                  <LinkHover href="#" label="Admission Guidance" />
                </li>
                <li>
                  <LinkHover href="#" label="Testimonials" />
                </li>
                <li>
                  <LinkHover href="#" label="Career Counselling" />
                </li>
              </ul>
            </nav>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center p-[1rem]">
            <p className="font-semibold md:text-[1.5rem]">Quick Links</p>
            <nav className="mt-[1em]">
              <ul className="space-y-1 text-center text-[1rem] md:text-start">
                <li>
                  <LinkHover href="#" label="Join Us" />
                </li>
                <li>
                  <LinkHover href="#" label="Privacy Policy" />
                </li>
                <li>
                  <LinkHover href="#" label="Needed Documents" />
                </li>
              </ul>
            </nav>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center gap-2 p-[1rem]">
            <p className="font-semibold md:text-[1.5rem]">Get In Touch</p>
            <div className="mx-auto mt-[1em] flex flex-col gap-2 text-center text-[1rem] md:text-start">
              <div className="flex items-center justify-center gap-2 md:w-fit">
                <Phone className="size-5" />
                <p>Phone</p>
              </div>
              <p>+01 986623</p>
              <p>+977 98534563</p>

              <div className="flex w-fit items-center justify-center gap-2">
                <Mail className="size-5" />
                <span>Email</span>
                <p>email@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <hr className="mx-auto my-[1em] w-[95%] opacity-20" />

        <div className="flex items-center justify-center p-[0.875rem] text-[0.75rem] font-medium md:p-[1.5rem] md:text-[1rem]">
          <Copyright /> <p> {date} | ALL RIGHTS RESERVED BY UNIVERQUEST</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
