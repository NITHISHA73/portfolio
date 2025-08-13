import React from "react";
import { Award } from "lucide-react";

export default function Education() {
  const certifications = [
    {
      name: "SQL and Relational Database 101",
      issuer: "Online Course",
      link: "https://drive.google.com/file/d/1JsfLkQvcPxmywQQyqZRt5F3jBGvKiIe-/view?usp=drive_link",
    },
    {
      name: "Foundations of User Experience (UX) Design",
      issuer: "Google/Coursera",
      link: "https://drive.google.com/file/d/1Cab5MCMleR5XOTTcKlhoiMf_PEDxit4o/view",
    },
    {
      name: "Google Cloud Computing Foundation",
      issuer: "Google Cloud",
      link: "https://drive.google.com/file/d/1Wd2l5cab8YWlMe91J1-hk1Oztrr7wiDa/view",
    },
    {
      name: "Foundation of Cybersecurity",
      issuer: "Online Course",
      link: "https://drive.google.com/file/d/1sN1ahQpEHv1ATr8WFjBc8sxWUj-cKRVZ/view",
    },
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              Education
            </h3>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900">
                  B.Tech Computer Science Engineering
                </h4>
                <p className="text-blue-600 font-medium">
                  Karunya Institute of Technology and Science
                </p>
                <p className="text-gray-600">2020 - 2024</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-gray-900">
                  Higher Secondary Certificate (HSC)
                </h4>
                <p className="text-gray-700">Suguna RIP V School, Coimbatore</p>
                <p className="text-gray-600">2018 - 2020</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-gray-900">
                  Secondary School Leaving Certificate (SSLC)
                </h4>
                <p className="text-gray-700">
                  Brindisi Higher Secondary School, Coimbatore
                </p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-blue-50 p-4 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center">
                    <Award
                      className="text-blue-600 mr-4 flex-shrink-0"
                      size={24}
                    />
                    <div>
                      <span className="text-gray-900 font-medium block">
                        {cert.name}
                      </span>
                      <span className="text-gray-600 text-sm">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View
                  </a>
                </div>
              ))}
            </div>

            {/* Publication */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">
                Publication
              </h4>
              <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-600">
                <h5 className="font-semibold text-gray-900 mb-2">
                  "Utilizing IoT for Animal Farming Waste Detection: YOLO-based
                  Plastic Component Tracking with Buzzer Alert System"
                </h5>
                <p className="text-gray-700 text-sm">
                  Research publication focusing on IoT implementation in
                  agricultural waste management systems using computer vision
                  and machine learning techniques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
