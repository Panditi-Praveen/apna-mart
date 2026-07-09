import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-3xl font-bold text-green-400">
            Apna Mart
          </h2>

          <p className="mt-4 text-gray-300">
            Fresh groceries delivered to your doorstep.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Vegetables</li>
            <li>Non-Veg</li>
            <li>Dairy</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Support</h3>

          <ul className="space-y-2">
            <li>Contact</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>

          <div className="flex gap-5 text-2xl">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedin />
          </div>
        </div>

      </div>

      <div className="text-center border-t border-gray-700 py-5">
        © 2026 Apna Mart. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;