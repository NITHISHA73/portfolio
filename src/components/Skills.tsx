import React from "react";
import { Code, Server, Database, Smartphone } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      icon: <Code size={24} />,
      title: "Frontend Development",
      skills: ["React.js", "TypeScript", "TailwindCSS", "HTML5"],
    },
    {
      icon: <Server size={24} />,
      title: "Backend Development",
      skills: [
        "RESTful APIs",
        "Node.js",
        "Express.js",
        "Java",
        "Microservices",
      ],
    },
    {
      icon: <Database size={24} />,
      title: "Database & Tools",
      skills: ["PostgreSQL", "Redis", "MySQL", "Docker", "Postman"],
    },
    {
      icon: <Smartphone size={24} />,
      title: "Methodologies",
      skills: ["Agile", "Scrum", "RESTful API Development", "TortoiseSVN"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-blue-600 mb-4">{category.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
