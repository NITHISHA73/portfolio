import React from "react";
import { MapPin, Phone, Mail, Calendar } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Profile Summary
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Motivated Full Stack Developer with 1+ year of experience in
              building scalable web applications using React.js, Node.js,
              TypeScript, and PostgreSQL. Skilled in RESTful API design, Redis
              caching, and Agile/Scrum collaboration.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Proven ability to deliver robust solutions with minimal
              supervision and a strong focus on performance, maintainability,
              and teamwork. I'm excited about the opportunity to be part of
              incredible growth journeys.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-xl">
            <h4 className="text-xl font-semibold text-gray-900 mb-6">
              Quick Facts
            </h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700">Chennai, Tamil Nadu</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700">8870305859</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700">nithisha0377@gmail.com</span>
              </div>
              <div className="flex items-center">
                <Calendar className="text-blue-600 mr-3" size={20} />
                <span className="text-gray-700">1+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
