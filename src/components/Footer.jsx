import React from "react";
import { Github } from "lucide-react";
import logo from "/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-black border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row md:justify-between gap-8">
        
        {/* Left: Logo & description */}
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <div className="flex items-center gap-2">
            <img src={logo} alt="logo" className="w-10 h-10" />
            <span className="font-work text-2xl font-bold text-[#632EE3]">
              HERO.<span className="text-[#632EE3]">IO</span>
            </span>
          </div>
          <p className="text-gray-600 text-sm max-w-xs">
            Building productive apps to make life smarter, simpler & more exciting.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-col items-center gap-2">
          <h4 className="font-semibold text-black">Quick Links</h4>
          <ul className="space-y-1">
            <li>
              <a href="/" className="text-gray-600 hover:text-[#632EE3] transition">Home</a>
            </li>
            <li>
              <a href="/apps" className="text-gray-600 hover:text-[#632EE3] transition">Apps</a>
            </li>
            <li>
              <a href="/install" className="text-gray-600 hover:text-[#632EE3] transition">Installation</a>
            </li>
          </ul>
        </div>

        {/* Right: Support */}
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
          <h4 className="font-semibold text-black">Support us</h4>
          <a
            href="https://github.com/arrahman69"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-md text-white shadow hover:opacity-90 transition-transform duration-500 hover:scale-105"
          >
            <Github size={20} /> Contribute
          </a>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-6 mb-4">
        {/* Portfolio */}
        <a
          href="https://arrahman69.github.io/my-protflio-website/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition-transform"
          aria-label="Portfolio"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 24 24">
            <path
              fill="black"
              d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 
                 10-4.477 10-10S17.523 2 12 2zm0 1.5c4.694 0 8.5 3.806 
                 8.5 8.5S16.694 20.5 12 20.5 3.5 16.694 3.5 12 
                 7.306 3.5 12 3.5zm0 2a6.5 6.5 0 1 0 0 13 
                 6.5 6.5 0 0 0 0-13zm0 1.5a5 5 0 1 1 0 10 
                 5 5 0 0 1 0-10zm0 1.5c-1.933 0-3.5 1.567-3.5 
                 3.5s1.567 3.5 3.5 3.5 3.5-1.567 3.5-3.5-1.567-3.5-3.5-3.5z"
            />
          </svg>
        </a>

        {/* Twitter/X */}
        <a
          href="https://x.com/A_R_Rah_Man"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition-transform"
          aria-label="Twitter"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 24 24">
            <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 
              1.014-.611 1.794-1.574 2.163-2.724-.951.555-2.005.959-3.127 
              1.184-.897-.959-2.178-1.56-3.594-1.56-2.717 
              0-4.924 2.206-4.924 4.924 0 .39.045.765.127 
              1.124-4.09-.205-7.719-2.166-10.148-5.144-.424.722-.666 
              1.561-.666 2.475 0 1.708.87 3.216 2.188 
              4.099-.807-.026-1.566-.247-2.228-.616v.06c0 
              2.385 1.693 4.374 3.946 
              4.827-.413.111-.849.171-1.296.171-.314 
              0-.615-.03-.916-.086.631 1.953 2.445 
              3.376 4.6 3.419-1.68 1.319-3.809 
              2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 
              2.189 1.402 4.768 2.221 7.557 
              2.221 9.054 0 14-7.496 14-13.986 
              0-.21 0-.423-.016-.637.961-.689 
              1.8-1.56 2.46-2.548z" />
          </svg>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/its.abdurrahman1/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition-transform"
          aria-label="Instagram"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 24 24">
            <path
              fill="black"
              d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
            />
          </svg>
        </a>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/theabdurrahman"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition-transform"
          aria-label="Facebook"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 24 24">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54v-2.891h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.465h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.891h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
          </svg>
        </a>
      </div>

      <div className=" text-center text-gray-500 text-sm mb-4">
       <div className="mt-5"> © {new Date().getFullYear()} HERO.IO. All rights reserved. 
        <p className="mt-5 ">Designed  by</p>
        ᴀʙᴅᴜʀ <span className="font-bold text-2xl bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">ʀᴀʜᴍᴀɴ</span></div>
      </div>
    </footer>
  );
};

export default Footer;
