import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"; // Import icons

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#72a1ed] text-white" style={{ marginTop:'8vh'}}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Contact Details */}
          <div className="mb-6 md:mb-0">
            <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
            <p className="text-white">Email: chahatpandey1304@gmail.com</p>
            <p className="text-white">Phone: +91 7985630686</p>
            <p className="text-white">Address: Ghaziabad, UP, India</p>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-8 mb-6 md:mb-0 justify-center text-center">
            <a href="#about" className="text-white hover:text-white">
              About
            </a>
            <a href="#product" className="text-white hover:text-white">
              Product
            </a>
            <a href="#blog" className="text-white hover:text-white">
              Blog
            </a>
            <a href="#calculator" className="text-white hover:text-white">
              Calculator
            </a>
            <a href="#contact" className="text-white hover:text-white">
              Contact
            </a>
          </div>

          {/* Created By */}
          {/* <div className="text-center md:text-right">
            <p className="text-white">
              &copy; 2024 AirGuard. All rights reserved.
            </p>
            <p className="text-white">Created by Your Name</p>
          </div> */}
        </div>

        {/* Footer Bottom with Social Icons */}
        <div className="bg-[#72a1ed] py-4 mt-4">
          <div className="container mx-auto text-center">
            <p className="text-white mb-4">
              Follow us on:
              <a href="https://facebook.com" className="inline-block text-white hover:text-white ml-4">
                <FaFacebookF size={20} />
              </a>
              <a href="https://twitter.com" className="inline-block text-white hover:text-white ml-4">
                <FaTwitter size={20} />
              </a>
              <a href="https://linkedin.com" className="inline-block text-white hover:text-white ml-4">
                <FaLinkedinIn size={20} />
              </a>
            </p>
            <p className="text-white">&copy; 2024 AirGuard. All rights reserved.</p>
            <p className="text-white">Created with ❤️</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
