import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3 uppercase">
            All in fair ltd
          </h3>
          <p>Providing solutions since 2024.</p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact Us</h3>
          <ul className="space-y-2">
            <li className="flex items-center justify-center md:justify-start">
              <FaEnvelope className="mr-2" /> info@aif.com.bd
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <FaPhoneAlt className="mr-2" /> +880 2488-12071, 72, 73, 74
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <FaGlobe className="mr-2" /> www.aif.com.bd
            </li>
          </ul>
        </div>

        {/* Address Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Headquarters
          </h3>
          <p className="flex items-center justify-center md:justify-start">
            <FaMapMarkerAlt className="mr-2" />
            Uday Tower, 57 & 57A Gulshan Avenue, Gulshan-1, Dhaka-1212,
            Bangladesh
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center border-t border-gray-700 pt-6">
        <p>&copy; 2024 All in fair ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
