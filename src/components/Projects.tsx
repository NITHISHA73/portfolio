// import React from "react";
// import { ExternalLink } from "lucide-react";

// export default function Projects() {
//   const projects = [
//     {
//       title: "Dynamic Backend Orchestration Framework",
//       period: "September 2024 - March 2025",
//       description:
//         "A comprehensive backend framework supporting RBAC, rule engine execution, workflow orchestration, and scheduler tasks built for enterprise-grade scalability using React.js, Node.js, and PostgreSQL.",
//       technologies: [
//         "React.js",
//         "Node.js",
//         "TypeScript",
//         "PostgreSQL",
//         "Redis",
//       ],
//       highlights: [
//         "80% API response time reduction through Redis caching",
//         "60% database load decrease with optimized queries",
//         "Enterprise-grade scalability with custom framework",
//         "Role-based access control implementation",
//       ],
//     },
//     {
//       title: "CRM - Customer Relationship Management System",
//       period: "April 2025 - Present",
//       description:
//         "A full-featured CRM system with advanced customer management capabilities, sales tracking, and analytics dashboard built with modern web technologies.",
//       technologies: [
//         "React.js",
//         "Express.js",
//         "PostgreSQL",
//         "TailwindCSS",
//         "TypeScript",
//       ],
//       highlights: [
//         "Real-time analytics dashboard",
//         "Advanced customer segmentation",
//         "Automated workflow management",
//         "Role-based access control",
//       ],
//     },
//   ];

//   return (
//     <section id="projects" className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">
//             Featured Projects
//           </h2>
//           <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
//         </div>
//         <div className="grid lg:grid-cols-2 gap-8">
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
//             >
//               <div className="p-8">
//                 <div className="flex items-start justify-between mb-4">
//                   <h3 className="text-xl font-semibold text-gray-900">
//                     {project.title}
//                   </h3>
//                   <ExternalLink
//                     size={20}
//                     className="text-gray-400 hover:text-blue-600 cursor-pointer"
//                   />
//                 </div>
//                 <p className="text-blue-600 font-medium mb-4">
//                   {project.period}
//                 </p>
//                 <p className="text-gray-700 mb-6">{project.description}</p>

//                 <div className="mb-6">
//                   <h4 className="font-semibold text-gray-900 mb-2">
//                     Technologies:
//                   </h4>
//                   <div className="flex flex-wrap gap-2">
//                     {project.technologies.map((tech, techIndex) => (
//                       <span
//                         key={techIndex}
//                         className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-2">
//                     Key Achievements:
//                   </h4>
//                   <ul className="space-y-1">
//                     {project.highlights.map((highlight, highlightIndex) => (
//                       <li
//                         key={highlightIndex}
//                         className="text-gray-700 text-sm"
//                       >
//                         • {highlight}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useState, useEffect } from "react";
import {
  ExternalLink,
  Code,
  Database,
  Zap,
  Shield,
  Calendar,
  Users,
  BarChart3,
  GitBranch,
  Server,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function Projects() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  const projects = [
    {
      title: "Dynamic Backend Orchestration Framework",
      period: "September 2024 - March 2025",
      // status: "Completed",
      description:
        "A comprehensive enterprise-grade backend framework featuring Redis-based dynamic caching, RBAC security, rule engine execution, workflow orchestration, and scheduler tasks. Built for high-performance scalability with advanced caching strategies.",
      technologies: [
        "React.js",
        "Node.js",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Express.js",
      ],
      highlights: [
        "80% API response time reduction through Redis caching",
        "60% database load decrease with optimized queries",
        "Enterprise-grade scalability with custom framework",
        "Role-based access control implementation",
        "Dynamic cache eviction with TTL control",
        "Custom decorators for efficient key tracking",
      ],
      keyFeatures: [
        {
          icon: <Shield className="w-5 h-5" />,
          title: "Security & RBAC",
          desc: "Role-based authorization system",
        },
        {
          icon: <Zap className="w-5 h-5" />,
          title: "Rule Engine",
          desc: "Dynamic rule execution framework",
        },
        {
          icon: <GitBranch className="w-5 h-5" />,
          title: "Workflow Management",
          desc: "Automated workflow orchestration",
        },
        {
          icon: <Clock className="w-5 h-5" />,
          title: "Scheduler Engine",
          desc: "Task scheduling and automation",
        },
      ],
      gradient: "from-blue-600 to-purple-700",
      bgGradient: "from-blue-50 to-purple-50",
    },
    {
      title: "CRM - Customer Relationship Management System",
      period: "April 2025 - Present",
      // status: "In Development",
      description:
        "A full-featured CRM system with advanced customer management capabilities, real-time analytics dashboard, and automated workflow management. Features comprehensive sales tracking and customer segmentation.",
      technologies: [
        "React.js",
        "Express.js",
        "PostgreSQL",
        "TailwindCSS",
        "TypeScript",
        "Chart.js",
      ],
      highlights: [
        "Real-time analytics dashboard with live data",
        "Advanced customer segmentation algorithms",
        "Automated workflow management system",
        "Role-based access control integration",
        "Interactive sales pipeline visualization",
        "Custom reporting and export features",
      ],
      keyFeatures: [
        {
          icon: <Users className="w-5 h-5" />,
          title: "Customer Management",
          desc: "360-degree customer view",
        },
        {
          icon: <BarChart3 className="w-5 h-5" />,
          title: "Analytics Dashboard",
          desc: "Real-time insights and metrics",
        },
        {
          icon: <GitBranch className="w-5 h-5" />,
          title: "Sales Pipeline",
          desc: "Visual pipeline management",
        },
        {
          icon: <Server className="w-5 h-5" />,
          title: "Data Integration",
          desc: "Multi-source data aggregation",
        },
      ],
      gradient: "from-emerald-600 to-teal-700",
      bgGradient: "from-emerald-50 to-teal-50",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleCards([0, 1]);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const getStatusBadge = (status) => {
    const isCompleted = status === "Completed";
    return (
      <span
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
          isCompleted
            ? "bg-green-100 text-green-800"
            : "bg-orange-100 text-orange-800"
        }`}
      >
        <div
          className={`w-2 h-2 rounded-full ${
            isCompleted ? "bg-green-400" : "bg-orange-400"
          }`}
        ></div>
        {status}
      </span>
    );
  };

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden min-h-screen"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          {/* <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-blue-100 mb-8">
            <Code className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700 font-semibold">
              Portfolio Projects
            </span>
          </div> */}
          <h2 className="text-6xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-6">
          Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcasing enterprise-grade solutions with modern technologies and
            scalable architectures
          </p>
          <div className="flex justify-center mt-8">
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl hover:bg-white transition-all duration-500 transform ${
                visibleCards.includes(index)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              } ${hoveredCard === index ? "scale-[1.02] shadow-3xl" : ""}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Gradient Border */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[2px]`}
              >
                <div className="absolute inset-[2px] bg-white/95 backdrop-blur-sm rounded-3xl"></div>
              </div>

              {/* Content */}
              <div className="relative p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                        {project.title}
                      </h3>
                      <ExternalLink
                        size={20}
                        className="text-gray-400 hover:text-blue-600 cursor-pointer transform hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    {/* <div className="flex items-center gap-3">
                      <p className="text-blue-600 font-semibold">
                        {project.period}
                      </p>
                      {getStatusBadge(project.status)}
                    </div> */}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {project.keyFeatures.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl hover:bg-white/80 hover:shadow-md transition-all duration-300 border border-gray-100"
                      >
                        <div className="text-blue-600 mt-0.5">
                          {feature.icon}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">
                            {feature.title}
                          </div>
                          <div className="text-gray-600 text-xs">
                            {feature.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-purple-500" />
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${project.gradient} text-white hover:shadow-lg transform hover:scale-105 transition-all duration-200 cursor-default`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    Key Achievements:
                  </h4>
                  <div className="space-y-3">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div
                        key={highlightIndex}
                        className="flex items-start gap-3 p-4 bg-white/50 backdrop-blur-sm rounded-xl hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-indigo-50/80 transition-all duration-300 border border-gray-100/50"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2.5 flex-shrink-0"></div>
                        <span className="text-gray-700 font-medium">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.bgGradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-3xl pointer-events-none`}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        {/* <div className="text-center mt-20">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 cursor-pointer">
            <GitBranch className="w-6 h-6" />
            View More Projects on GitHub
            <ExternalLink className="w-6 h-6" />
          </div>
          <p className="text-gray-600 mt-6 text-lg">
            Explore my complete portfolio and open source contributions
          </p>
        </div> */}

        {/* Additional Stats Section */}
        {/* <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50">
            <div className="text-3xl font-bold text-blue-600 mb-2">2+</div>
            <div className="text-gray-700 font-medium">Major Projects</div>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50">
            <div className="text-3xl font-bold text-indigo-600 mb-2">80%</div>
            <div className="text-gray-700 font-medium">Performance Boost</div>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50">
            <div className="text-3xl font-bold text-purple-600 mb-2">6+</div>
            <div className="text-gray-700 font-medium">Technologies</div>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50">
            <div className="text-3xl font-bold text-teal-600 mb-2">100%</div>
            <div className="text-gray-700 font-medium">Client Satisfaction</div>
          </div>
        </div> */}
      </div>
    </section>
  );
}