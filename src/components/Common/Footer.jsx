import { FaInstagram, FaMeta, FaTwitter } from 'react-icons/fa6';
export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-sm text-gray-600">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Newsletter</h3>
          <p className="text-gray-500 mb-2">
            Be the first to hear about new products, exclusive events, and
            online offers.
          </p>
          <p className="text-gray-500 mt-4 mb-4">
            Sign up and get 10% off your first order.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-black"
            />
            <button
              type="submit"
              className="px-4 bg-black text-white rounded-r-md cursor-pointer hover:bg-gray-800"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Shop</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-black">
                Men’s Top Wear
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Women’s Top Wear
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Men’s Bottom Wear
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Women’s Bottom Wear
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Support</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-black">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black">
                Features
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-black">
              <FaMeta size={20} />
            </a>
            <a href="#" className="hover:text-black">
              <FaInstagram size={20} /> 
            </a>
            <a href="#" className="hover:text-black">
              <FaTwitter size={20}/>
            </a>
          </div>
          <p className="font-medium text-gray-900">Call Us</p>
          <p className="text-gray-800 font-semibold">0123-456-789</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © 2024, CompileTab. All Rights Reserved.
      </div>
    </footer>
  );
}
