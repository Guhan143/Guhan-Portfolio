
import React from "react";
import { motion } from "framer-motion";
import { FaCircle, FaArrowRight } from "react-icons/fa";

const Projects = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const upcomingContainerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const upcomingColumnVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const upcomingItemVariant = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    hover: {
      x: 10,
      transition: { duration: 0.2 },
    },
  };

  // UI / UX DESIGN PROJECTS
  const uiuxProjects = [
    {
      title: "Salon Booking App",
      description:
        "Designed a seamless appointment booking experience with user flows, wireframes, and interactive prototypes.",
      tools: ["Figma", "Wireframe", "Prototype"],
      figmaLink:
        "https://www.figma.com/design/QbfjgZ1xi9USl4ZpQN6Obr/Untitled?node-id=0-1&t=sdefuTTZ5hBxnqxb-1",
    },
    {
      title: "Clinic Website",
      description:
        "Healthcare-focused website design with intuitive navigation and responsive user experience.",
      tools: ["Figma", "Wireframe", "Prototype"],
      figmaLink:
        "https://www.figma.com/design/awInTxKyhtohW0CiDefwMx/Sree-Skin---Hair-Clinic?node-id=0-1&t=9hBreuE0atHkIZpB-1",
    },
    {
      title: "Booking App Dashboard",
      description:
        "Modern booking system dashboard for managing appointments and schedules.",
      tools: ["Figma", "Wireframe", "Prototype"],
      figmaLink:
        "https://www.figma.com/design/FFn7tvpVFUajZ4DejcE9Dq/Booking-Apps?node-id=483-821&t=3SB8B6rFKQyea2V4-1",
    },
    {
      title: "Photography Website",
      description:
        "Creative portfolio website focused on visual storytelling and premium presentation.",
      tools: ["Figma", "Wireframe", "Prototype"],
      figmaLink:
        "https://www.figma.com/design/MPH7XKDaxQwPBBVAbZ3Wyj/D-Studios?node-id=340-8781&t=ZcdOJtYT1vnrvSHI-1",
    },
  ];

  // WEB DEVELOPMENT PROJECTS
  const developmentProjects = [
    {
      title: "E-Commerce Website",
      description:
        "Full-stack shopping platform with authentication, product management, cart, and order processing.",
      tools: ["React", "Node.js", "Express", "MongoDB"],
      link: "", // Add AK Laboratory replacement after receiving its live link.
    },
    {
      title: "TeamFlow - Team Management System",
      description:
        "A full-stack team and project management platform featuring role-based access, team collaboration, task assignments, project tracking, and multi-level task approval workflows.",
      tools: [
        "React",
        "Python",
        "FastAPI",
        "MongoDB",
        "Tailwind CSS",
      ],
      link: "https://teamflow-sable.vercel.app/",
    },
  ];

  // UPCOMING PROJECTS
  const upcomingProjects = {
    uiux: [
      "Travel Booking App",
      "Food Delivery App",
      "Fitness Tracker",
      "Real Estate Platform",
      "Learning Management System",
      "AI Productivity Dashboard",
    ],
    web: [
      "Job Portal",
      "Expense Tracker",
      "Project Management Tool",
      "Inventory Management System",
      "Hospital Management System",
      "AI Resume Builder",
    ],
    java: [
      "Library Management System",
      "Banking Application",
      "Employee Payroll System",
      "Hotel Reservation System",
      "Student Management System",
      "Online Examination System",
    ],
  };

  return (
    <motion.section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {/* UI / UX SECTION */}
      <div className="mb-20">
        <motion.h2 className="flex items-center gap-3 text-3xl font-bold mb-4">
          <FaCircle className="text-bg-text text-xs" />
          Crafting Meaningful Digital Experiences
        </motion.h2>

        <motion.p
          className="leading-8 text-secondary-color max-w-3xl mb-10"
          variants={fadeInUp}
        >
          From research and wireframes to high-fidelity prototypes, I design
          user-centered experiences that balance usability, aesthetics, and
          business goals.
        </motion.p>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={staggerContainer}
        >
          {uiuxProjects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-bg-color border border-zinc-800 rounded-3xl p-8 hover:border-bg-text transition-all duration-300"
              variants={itemVariant}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-bg-text text-sm mb-3">UI / UX Design</p>

              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="leading-8 text-secondary-color mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full border text-sm text-bg-text"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href={project.figmaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-bg-text border rounded-full px-4 py-2 w-fit hover:scale-105 transition-all"
              >
                View Figma Design <FaArrowRight />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* WEB DEVELOPMENT SECTION */}
      <div className="mb-20">
        <motion.h2 className="flex items-center gap-3 text-3xl font-bold mb-4">
          <FaCircle className="text-bg-text text-sm" />
          Engineering Modern Web Solutions
        </motion.h2>

        <motion.p
          className="leading-8 text-secondary-color mb-10 max-w-3xl"
          variants={fadeInUp}
        >
          Building scalable, responsive, and high-performance web applications
          using modern technologies and development best practices.
        </motion.p>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={staggerContainer}
        >
          {developmentProjects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-bg-color border border-zinc-800 rounded-3xl p-8 hover:border-bg-text transition-all duration-300"
              variants={itemVariant}
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-bg-text text-sm mb-3">
                Web Development
              </p>

              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="leading-8 text-secondary-color mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full border text-sm text-bg-text"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-bg-text border rounded-full px-4 py-2 w-fit hover:scale-105 transition-all"
                >
                  View Live Project <FaArrowRight />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-secondary-color border border-zinc-700 rounded-full px-4 py-2 cursor-not-allowed opacity-60">
                  Live Link Coming Soon
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* UPCOMING PROJECTS SECTION */}
      <motion.div
        className="bg-bg-color border border-zinc-800 rounded-3xl p-8"
        variants={fadeInUp}
      >
        <motion.h2 className="flex items-center gap-3 mb-4 text-3xl font-bold">
          <FaCircle className="text-bg-text text-sm" />
          What's Next On My Journey
        </motion.h2>

        <motion.div
          className="grid lg:grid-cols-3 sm:grid-cols-1 gap-8"
          variants={upcomingContainerVariant}
        >
          {Object.entries(upcomingProjects).map(([key, list]) => (
            <motion.div key={key} variants={upcomingColumnVariant}>
              <h3 className="text-bg-text text-xl font-semibold mb-4 capitalize">
                {key} Projects
              </h3>

              <div className="space-y-4">
                {list.map((item) => (
                  <motion.div
                    key={item}
                    className="border-l-2 border-bg-text pl-4 cursor-pointer"
                    variants={upcomingItemVariant}
                    whileHover="hover"
                  >
                    <span className="text-secondary-color hover:text-bg-text transition-colors">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Projects;
