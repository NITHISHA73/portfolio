import React from "react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="space-y-12">
          {/* Current Role */}
          <div className="bg-gray-50 p-8 rounded-xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  Junior Software Developer
                </h3>
                <p className="text-blue-600 font-medium">
                  Chennai | 2025 - Present
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Frontend Development:
                </h4>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>
                    Designed and implemented user-facing features in React.js
                    applications, improving rendering performance by 25% through
                    component-level optimization.
                  </li>
                  <li>
                    Built and styled responsive UIs using Tailwind CSS and
                    HTML5, enhancing usability and visual consistency, which
                    improved navigation speed by 30% in ERP modules.
                  </li>
                  <li>
                    Integrated framework-level APIs (authentication, scheduler,
                    RBAC) into modules, improving feature delivery speed by 30%.
                  </li>
                  <li>
                    Created reusable components and services for seamless
                    functionality across modules.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Backend Development:
                </h4>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>
                    Developed and maintained modular backend services using
                    Node.js, Express.js, and TypeScript, following
                    controller-service-repository architecture.
                  </li>
                  <li>
                    Engineered RESTful APIs with complex business logic,
                    incorporating validation via Zod and custom validators.
                  </li>
                  <li>
                    Designed normalized PostgreSQL schemas with optimized
                    queries using indexes and joins, improving performance by up
                    to 50%.
                  </li>
                  <li>
                    Created a custom backend framework with RBAC, rule engine,
                    workflow orchestration, and scheduler tasks for
                    enterprise-grade scalability.
                  </li>
                  <li>
                    Implemented Redis-based caching to reduce API response time
                    by ~80% and database load by 60%.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Internships */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              Internships
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl">
                <h4 className="text-xl font-semibold text-gray-900">
                  CISCO Networking Academy
                </h4>
                <p className="text-gray-600 font-medium mb-3">
                  AICTE Virtual Internship Program in Cybersecurity | 2023
                </p>
                <p className="text-gray-700">
                  Developed robust network security solutions and completed
                  Packet Tracer Skills Integration Challenge, showcasing
                  proficiency in configuring routers and implementing VPN
                  connections.
                </p>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-xl">
                <h4 className="text-xl font-semibold text-gray-900">
                  UI/UX Design Intern
                </h4>
                <p className="text-gray-600 font-medium mb-3">
                  Internshala | 2022
                </p>
                <p className="text-gray-700">
                  Gained proficiency in design principles, wireframing,
                  prototyping, and front-end technologies. Skilled at crafting
                  user-friendly digital experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
