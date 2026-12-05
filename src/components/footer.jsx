import React from 'react';
const Footer = () => {
  return (
    <>
      <footer className="bg-[#1c2331] text-white">
        {/* Social Networks Section */}
        <div className="bg-[#6351ce] p-4 text-center font-semibold">
          <p className="animate-fade-in">
            Get connected with us on social networks:
          </p>
          <div className="flex justify-center items-center space-x-4 md:space-x-6 mt-4">
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#1877F2] transition duration-300">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#1DA1F2] transition duration-300">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#DB4437] transition duration-300">
              <i className="fab fa-google"></i>
            </a>
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#E1306C] transition duration-300">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#0077B5] transition duration-300">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="text-white text-xl md:text-2xl hover:text-[#333] transition duration-300">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>

        {/* Footer Content */}
        <div className="container mx-auto px-6 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Company Section */}
            <div>
              <h6 className="text-lg font-bold uppercase tracking-wide">
                Company Name
              </h6>
              <div className="w-16 h-1 bg-[#7c4dff] my-2 animate-grow"></div>
              <p className="text-gray-400">
                Here you can use rows and columns to organize your footer content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </p>
            </div>
            {/* Useful Links Section */}
            <div>
              <h6 className="text-lg font-bold uppercase tracking-wide">
                Useful Links
              </h6>
              <div className="w-16 h-1 bg-[#7c4dff] my-2 animate-grow"></div>
              <ul className="space-y-2">
                <li>
                  <a href="#!" className="text-gray-400 hover:text-white transition duration-300">
                    Your Account
                  </a>
                </li>
                <li>
                  <a href="#!" className="text-gray-400 hover:text-white transition duration-300">
                    Become an Affiliate
                  </a>
                </li>
                <li>
                  <a href="#!" className="text-gray-400 hover:text-white transition duration-300">
                    Shipping Rates
                  </a>
                </li>
                <li>
                  <a href="#!" className="text-gray-400 hover:text-white transition duration-300">
                    Help
                  </a>
                </li>
              </ul>
            </div>
            {/* Contact Section */}
            <div>
              <h6 className="text-lg font-bold uppercase tracking-wide">
                Contact
              </h6>
              <div className="w-16 h-1 bg-[#7c4dff] my-2 animate-grow"></div>
              <ul className="space-y-2">
                <li className="text-gray-400">
                  <i className="fas fa-home mr-2"></i> New York, NY 10012, US
                </li>
                <li className="text-gray-400">
                  <i className="fas fa-envelope mr-2"></i> info@example.com
                </li>
                <li className="text-gray-400">
                  <i className="fas fa-phone mr-2"></i> + 01 234 567 88
                </li>
                <li className="text-gray-400">
                  <i className="fas fa-print mr-2"></i> + 01 234 567 89
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="text-center py-4 mt-10 border-t border-gray-700">
          <p className="text-gray-400">
            © 2025 PassOP. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
