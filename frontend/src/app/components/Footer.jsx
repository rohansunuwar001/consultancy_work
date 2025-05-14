import { ArrowRight, Copyright, Mail, Phone } from "lucide-react";
import Link from "next/link";

function Footer() {
  const date = new Date().getFullYear();

  return (
    <div>
      <div className="relative z-20 mx-auto mt-[5em] max-w-[1900px] bg-[rgb(255,211,190)] md:mt-[10em]">
        <div className="border-primary absolute bottom-full left-1/2 z-20 flex h-[15%] w-[80%] -translate-x-1/2 translate-y-1/2 flex-col items-center justify-center gap-1 border-1 bg-white px-[2em] py-[1em] text-[1rem] font-bold md:h-[55%] md:w-[90%]">
          <p className="text-[.8rem] md:text-[3rem]">
            Your Journey To <span className="text-primary">Success</span> Begins
            With Us!
          </p>
          <button className="flex h-fit w-fit items-center rounded-md bg-yellow-500 px-[1em] py-[.5em] text-[0.6255em] text-white transition-colors hover:bg-yellow-600 sm:text-[1rem]">
            <span> Contact Us Now</span> <ArrowRight size={10} />
          </button>
        </div>
        <div className="mt-[20%] pt-[5rem] md:flex md:justify-around md:pt-[10rem]">
          <div className="space-y-1 px-[1rem] md:w-[26.68em]">
            <p className="text-[0.875rem] md:text-[1.5rem]">UniverQuest</p>
            <p className="text-[1rem]">
              UniverQuest has helped thousands of students secure admissions in
              top universities worldwide with expert counseling for Indian and
              international education.
            </p>
            <button className="flex h-fit w-fit items-center rounded-md bg-yellow-500 px-[1em] py-[.5em] text-[0.6255em] text-white transition-colors hover:bg-yellow-600">
              Learn More
            </button>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center p-[1rem]">
            <p className="md:text-[1.375rem]">Who Are We</p>
            <nav className="mt-[1em]">
              <ul className="space-y-1 text-center text-[0.625rem] md:text-start md:text-[1rem]">
                <li>
                  <Link href="#">Introduction</Link>
                </li>
                <li>
                  <Link href="#">Admission Guidance</Link>
                </li>
                <li>
                  <Link href="#">Testimonials</Link>
                </li>
                <li>
                  <Link href="#">Career Counselling</Link>
                </li>
              </ul>
            </nav>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center p-[1rem]">
            <p className="md:text-[1.375rem]">Quick Links</p>
            <nav className="mt-[1em]">
              <ul className="space-y-1 text-center text-[0.625rem] md:text-start md:text-[1rem]">
                <li>
                  <Link href="#">Join Us</Link>
                </li>
                <li>
                  <Link href="#">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="#">Needed Documents</Link>
                </li>
              </ul>
            </nav>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-50 md:hidden" />
          <div className="flex flex-col items-center p-[1rem]">
            <p className="md:text-[1.375rem]">Get In Touch</p>
            <div className="mx-auto mt-[1em] flex flex-col text-center text-[0.625rem] md:text-start md:text-[1rem]">
              <div className="flex items-center justify-center gap-1 md:w-fit">
                <Phone className="size-2 md:size-5" />
                <p>Phone</p>
              </div>
              <p>+01 986623</p>
              <p>+977 98534563</p>

              <div className="flex w-fit items-center justify-center gap-1">
                <Mail className="size-2 md:size-5" />
                <span>Email</span>
                <p>email@gmail.com</p>
              </div>
            </div>
          </div>
          <hr className="mx-auto my-[1em] w-[90%] opacity-20 md:hidden" />
        </div>
        <div className="flex items-center justify-center p-[0.875rem] text-[0.75rem] font-medium md:p-[1.5rem] md:text-[1rem]">
          <Copyright /> <p>{date} | ALL RIGHTS RESERVED BY UNIVERQUEST</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
