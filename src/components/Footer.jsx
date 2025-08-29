import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1F1E24] text-white py-14 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-10 md:gap-20">
        {/* Logo and Join Button Section */}
        <div className="flex flex-col items-start md:items-start gap-6 min-w-[200px]">
          <div>
            <h2 className="text-3xl font-bold leading-tight">
             
              <span className="text-[#b70909]">The MovieStack</span>
            </h2>
          </div>
          <button className="px-6 py-3 border-2 border-[#b70909] text-[#b70909] rounded-full font-bold text-sm uppercase tracking-wide transition hover:bg-[#b70909] hover:text-white hover:-translate-y-0.5">
            Join The Community
          </button>
        </div>

        {/* Footer Links Section */}
        <div className="flex flex-col sm:flex-row gap-8 sm:gap-14 flex-1 flex-wrap md:flex-nowrap">
          {/* The Basics Column */}
          <div className="flex flex-col gap-3 items-start">
            <h3 className="text-base font-bold uppercase tracking-wide">The Basics</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li><a href="/about" className="hover: text-[#b70909]">About The MovieStack</a></li>
              <li><a href="/contactus" className="hover:text-[#b70909]">Contact Us</a></li>
              <li><a href="/support" className="hover:text-[#b70909]">Support Forums</a></li>
              <li><a href="/api" className="hover:text-[#b70909]">API Documentation</a></li>
              <li><a href="/status" className="hover:text-[#b70909]">System Status</a></li>
            </ul>
          </div>

          {/* Get Involved Column */}
          <div className="flex flex-col gap-3 items-start">
            <h3 className="text-base font-bold uppercase tracking-wide">Get Involved</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li><a href="/contribute" className="hover:text-[#8b00008c]">Contribution Bible</a></li>
              <li><a href="/add-movie" className="hover:text-[#8b00008c]">Add New Movie</a></li>
              <li><a href="/add-show" className="hover:text-[#8b00008c]">Add New TV Show</a></li>
            </ul>
          </div>

          {/* Community Column */}
          <div className="flex flex-col gap-3 items-start">
            <h3 className="text-base font-bold uppercase tracking-wide">Community</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li><a href="/guidelines" className="hover:text-[#8b00008c]">Guidelines</a></li>
              <li><a href="/discussions" className="hover:text-[#8b00008c]">Discussions</a></li>
              <li><a href="/leaderboard" className="hover:text-[#8b00008c]">Leaderboard</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="flex flex-col gap-3 items-start">
            <h3 className="text-base font-bold uppercase tracking-wide">Legal</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li><a href="/terms" className="hover:text-[#8b00008c]">Terms of Use</a></li>
              <li><a href="/api-terms" className="hover:text-[#8b00008c]">API Terms of Use</a></li>
              <li><a href="/privacy" className="hover:text-[#8b00008c]">Privacy Policy</a></li>
              <li><a href="/dmca" className="hover:text-[#8b00008c]">DMCA Policy</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-5 text-center">
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} The MovieStack. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
