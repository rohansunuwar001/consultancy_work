import { ArrowRight, Copyright, Mail, Phone } from "lucide-react";
import Link from "next/link";

function Footer() {
  const date = new Date().getFullYear();

  return (
    <div className="bg-[#FFD3BE]relative mt-[4em]">
      <div className="border-1 border-primary z-1000 w-[80%] top-[10px] left-1/2 -translate-x-1/2 absolute">
        <h2>Your Journey To Success Begins With Us!</h2>
        <button className="flex bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors">
          <span> Contact Us Now</span> <ArrowRight />
        </button>
      </div>
      <div>
        <h2>UniverQuest</h2>
        <p>
          UniverQuest has helped thousands of students secure admissions in top
          universities worldwide with expert counseling for Indian and
          international education.
        </p>
        <button className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors">
          Learn More
        </button>
      </div>
      <div>
        <h2>Quick Links</h2>
        <nav>
          <ul>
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
      <div>
        <h2>Get In Touch</h2>
        <div>
          <Phone />
          <p>+01 986623</p>
          <p>+977 98534563</p>

          <div>
            <Mail />
            <p>email@gmail.com</p>
          </div>
        </div>
      </div>
      <div>
        <Copyright /> <p>{date} | ALL RIGHTS RESERVED BY UNIVERQUEST</p>
      </div>
    </div>
  );
}

export default Footer;
