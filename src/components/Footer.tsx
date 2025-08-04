import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Zap } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(29,99,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(29,99,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">BusinessFlow Pro</h3>
            </div>

            <p className="text-gray-300 mb-8 leading-relaxed">
              Empowering businesses with comprehensive software solutions. From POS systems to HR management, we provide
              the tools you need to succeed.
            </p>

            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-teal-500 hover:to-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Solutions</h4>
            <ul className="space-y-4">
              {[
                "Point of Sale (POS)",
                "Human Resources",
                "Store Management",
                "Inventory Tracking",
                "Appointment Scheduling",
                "Business Analytics",
              ].map((solution, index) => (
                <li key={index}>
                  <a
                    href="#solutions"
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-teal-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {solution}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Company</h4>
            <ul className="space-y-4">
              {[
                { name: "About Us", href: "#about" },
                { name: "Features", href: "#features" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Contact", href: "#contact" },
                { name: "Privacy Policy", href: "#" },
                { name: "Terms of Service", href: "#" },
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-teal-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Get in Touch</h4>
            <div className="space-y-6">
              <div className="flex items-center group">
                <div className="w-10 h-10 bg-gray-800 group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-blue-600 rounded-lg flex items-center justify-center mr-4 transition-all duration-300">
                  <Phone className="h-5 w-5 text-teal-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-500">Mon-Fri 8AM-8PM EST</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-10 h-10 bg-gray-800 group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-blue-600 rounded-lg flex items-center justify-center mr-4 transition-all duration-300">
                  <Mail className="h-5 w-5 text-teal-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">hello@businessflowpro.com</p>
                  <p className="text-sm text-gray-500">24-hour response</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-10 h-10 bg-gray-800 group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-blue-600 rounded-lg flex items-center justify-center mr-4 mt-1 transition-all duration-300">
                  <MapPin className="h-5 w-5 text-teal-400 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    456 Business Avenue
                    <br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {currentYear} BusinessFlow Pro. All rights reserved. Built for modern businesses.
            </p>

            <div className="flex space-x-8">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                Cookie Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors text-sm">
                Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
