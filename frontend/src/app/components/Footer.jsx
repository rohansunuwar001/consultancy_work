import { ArrowRight, Copyright, Mail, Phone } from "lucide-react";
import Link from "next/link";

function Footer() {
  const date = new Date().getFullYear();

  return (
    <div className="bg-[rgb(255,211,190)] relative mt-[5em] border">
      <div className="flex p-[0.5em]  text-center  gap-1 px-[2em] py-[1em] justify-center items-center h-[15%] flex-col border-1 font-bold text-[1rem] bg-white border-primary z-1000 w-[80%] translate-y-1/2 bottom-full left-1/2 -translate-x-1/2 absolute">
        <p className="text-[.8em] ">
          Your Journey To <span className="text-primary">Success</span> Begins
          With Us!
        </p>
        <button className="w-fit h-fit text-[0.6255em] items-center flex bg-yellow-500 text-white px-[1em] py-[.5em] rounded-md  hover:bg-yellow-600 transition-colors">
          <span> Contact Us Now</span> <ArrowRight size={10} />
        </button>
      </div>
      <div className="mt-[20%]">
        <div className=" p-[2rem]">
          <p className="text-[0.875rem]">UniverQuest</p>
          <p className="text-[1rem]">
            UniverQuest has helped thousands of students secure admissions in
            top universities worldwide with expert counseling for Indian and
            international education.
          </p>
          <button className="w-fit h-fit text-[0.6255em] items-center flex bg-yellow-500 text-white px-[1em] py-[.5em] rounded-md  hover:bg-yellow-600 transition-colors">
            Learn More
          </button>
        </div>
        <hr className="w-[90%] opacity-50 mx-auto my-[1em]" />
        <div className="items-center flex flex-col ">
          <h3>Quick Links</h3>
          <nav className="mt-[1em] border">
            <ul className="text-[0.625rem] space-y-1 text-center">
              <li>
                <Link href="#">Join Us</Link>
              </li>
              <li>
                <Link href="#">Privacy Policy</Link>
              </li>
              <li>
                <Link href="#">Needed Documents</Link>
              </li>
              <li>
                <Link href="#">Career Counselling</Link>
              </li>
              <li>
                <Link href="#">Testimonials</Link>
              </li>
            </ul>
          </nav>
        </div>
        <hr className="w-[90%] opacity-50 mx-auto my-[1em]" />
        <div className="flex flex-col items-center ">
          <h3>Get In Touch</h3>
          <div className="mt-[1em] text-[0.625rem] flex flex-col mx-auto border text-center">
            <div className="border justify-center flex items-center gap-1">
              <Phone size={10} />
              <p>Phone</p>
            </div>
            <p>+01 986623</p>
            <p>+977 98534563</p>

            <div className="border w-fit flex gap-1 justify-center items-center">
              <Mail size={10} />
              <span>Email</span>
              <p>email@gmail.com</p>
            </div>
          </div>
        </div>
        <hr className="w-[90%] opacity-20 mx-auto my-[1em]" />
        <div className="border flex justify-center items-center font-medium text-[0.75rem]">
          <Copyright /> <p>{date} | ALL RIGHTS RESERVED BY UNIVERQUEST</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
