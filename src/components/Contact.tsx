import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or
            just having a chat about technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors">
            <Phone className="text-blue-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-gray-300">
              <a
                href="tel:8870305859"
                className="hover:text-blue-400 transition-colors"
              >
                8870305859
              </a>
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors">
            <Mail className="text-blue-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-300">
              <a
                href="mailto:nithisha0377@gmail.com"
                className="hover:text-blue-400 transition-colors"
              >
                nithisha0377@gmail.com
              </a>
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors">
            <MapPin className="text-blue-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-300">Chennai, Tamil Nadu</p>
          </div>
        </div>

        {/* Contact Form (Optional) */}
        {/* <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Send Me a Message
            </h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Subject"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div> */}
      </div>
    </section>
  );
}
