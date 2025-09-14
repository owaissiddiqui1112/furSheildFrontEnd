import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-teal-500 to-green-500 p-2 rounded-full">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold">FurShield</span>
            </div>
            <p className="text-gray-400 mb-6">
              Every Paw/Wing Deserves a Shield of Love. Comprehensive pet care platform for modern pet parents.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/care-hub" className="text-gray-400 hover:text-white transition-colors">Care Hub</Link></li>
              <li><Link to="/appointments" className="text-gray-400 hover:text-white transition-colors">Appointments</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/feedback" className="text-gray-400 hover:text-white transition-colors">Feedback</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-400">
              <p>hello@furshield.com</p>
              <p>1-800-FUR-SHIELD</p>
              <p>123 Pet Care Street, Animal City, AC 12345</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 FurShield. All rights reserved. Made with for pet lovers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
