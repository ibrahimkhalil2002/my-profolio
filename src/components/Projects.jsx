import React from "react";

export default function Projects({ accent }) {
  const projects = [
    { name: "Blog Website", desc: "Simple blog app with React & MongoDB" },
    { name: "Portfolio", desc: "Personal portfolio built with React" },
    { name: "E-commerce", desc: "Online shop project with cart system" },
  ];

  return (
    <section>
      <h3 className="text-3xl font-bold mb-6" style={{ color: accent }}>
        My Projects
      </h3>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow hover:scale-105 transition"
          >
            <h4 className="text-xl font-semibold">{p.name}</h4>
            <p className="text-gray-600 dark:text-gray-400 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
