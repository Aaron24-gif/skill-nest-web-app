import React from "react";
import "./FeaturedProjects.css";

const projects = [
  {
    id: 1,
    image: "/images/project1.jpg",
    title: "E-Commerce Website",
    description: "A fully functional e-commerce platform with a modern design.",
    link: "#",
  },
  {
    id: 2,
    image: "/images/project2.jpg",
    title: "Interior Design",
    description: "A stunning living room designed by our talented professionals.",
    link: "#",
  },
  {
    id: 3,
    image: "/images/project3.jpg",
    title: "Mobile App Development",
    description: "A cross-platform app for seamless user experience.",
    link: "#",
  },
];

const FeaturedProjects = () => {
  return (
    <div className="featured-projects">
      <h2>Our Featured Projects</h2>
      <p>Take a look at some of the amazing projects completed by our skilled professionals.</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProjects;
