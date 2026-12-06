
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";

import logo from "../../assets/rl-printers-logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#17172F] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div className="space-y-5">

            <Link to="/" className="inline-block rounded-lg bg-white p-2">
              <img
                src={logo}
                alt="RL Printers"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-300">
              Professional printing solutions for businesses,
              brands, organizations and individuals. We bring
              your ideas to life through quality printing.
            </p>

            <div className="flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-[#F36B21]" />
              <span className="h-1 w-4 rounded-full bg-[#37317F]" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/" className="transition hover:text-[#F36B21]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-[#F36B21]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#F36B21]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#F36B21]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#F36B21]">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              {[
                "Flex Printing",
                "Banner Printing",
                "Poster Printing",
                "Pamphlet Printing",
                "Visiting Cards",
                "Offset Printing",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="transition hover:text-[#F36B21]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Get In Touch
            </h3>

            <div className="space-y-5 text-sm text-gray-300">

              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-[#F36B21]" size={18} />
                <p>
                  Reti Chowk Rd & Nakhas Rd, Qazipur Khurd, Gorakhpur, Uttar Pradesh 273001, India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-[#F36B21]" size={18} />
                <span>+91-8810744035</span>
              </div>

              <div className="flex items-center gap-3">
                <FiMail className="shrink-0 text-[#F36B21]" size={18} />
                <span>rlprintersgkp@gmail.com</span>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#F36B21]"
              >
                Send an Enquiry
                <FiArrowUpRight size={17} />
              </Link>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center text-xs text-gray-400 sm:flex-row lg:px-8">

          <p>
            © {new Date().getFullYear()} RL Printers.
            All rights reserved.
          </p>

          <p>
            Quality Printing. Professional Results.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
