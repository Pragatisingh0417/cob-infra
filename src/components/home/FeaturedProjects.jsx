
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Building2,
} from "lucide-react";

import { projects } from "../../data/projects";

const categories = [
  "All Projects",
  "Residential",
  "Commercial",
];

const FeaturedProjects = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects = projects.filter(
    (project) =>
      project.featured &&
      (activeCategory === "All Projects" ||
        project.category === activeCategory)
  );

  return (
    <section
      id="featured-projects"
      className="overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              Our Portfolio
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Our Featured{" "}
            <span className="text-primary-dark">
              Projects.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Discover thoughtfully designed spaces where
            innovation, craftsmanship, and architectural
            excellence come together.
          </p>

        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 md:mb-14">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-md border px-4 py-3 text-xs
                font-semibold transition-all duration-300
                sm:px-7 sm:text-sm ${
                  activeCategory === category
                    ? "border-primary-dark bg-primary-dark text-white shadow-sm"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary hover:bg-light-green hover:text-primary-dark"
                }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
            >

              {/* Project Image */}
              <div className="relative h-[260px] overflow-hidden sm:h-[280px]">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Category Label */}
                <div className="absolute left-4 top-4 rounded-md bg-white px-4 py-2 shadow-sm">

                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary-dark">
                    {project.category}
                  </span>

                </div>

                {/* Floating Arrow */}
                <Link
                  to={`/projects/${project.category.toLowerCase()}`}
                  aria-label={`Explore ${project.category.toLowerCase()} projects`}
                  className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary-dark shadow-md transition-all duration-300 hover:bg-primary-dark hover:text-white"
                >
                  <ArrowUpRight size={24} />
                </Link>

              </div>

              {/* Project Information */}
              <div className="flex flex-1 flex-col p-6">

                <div className="mb-3 flex items-center gap-2">

                  <Building2
                    size={16}
                    className="text-primary-dark"
                  />

                  <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    {project.type}
                  </span>

                </div>

                <h3 className="text-xl font-bold text-secondary transition-colors duration-300 group-hover:text-primary-dark">

                  {project.title}

                </h3>

                {project.location && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">

                    <MapPin
                      size={16}
                      className="text-primary-dark"
                    />

                    <span>{project.location}</span>

                  </div>
                )}

                <div className="mt-auto pt-6">

                  <Link
                    to={`/projects/${project.category.toLowerCase()}`}
                    className="flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-primary-dark transition-colors hover:text-secondary"
                  >
                    Explore Projects

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            No projects available in this category yet.
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 md:mt-16">

          <Link
            to="/projects/residential"
            className="inline-flex items-center justify-center gap-3 rounded-md bg-primary-dark px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-secondary"
          >
            Residential Projects
            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/projects/commercial"
            className="inline-flex items-center justify-center gap-3 rounded-md border border-primary-dark bg-white px-6 py-4 text-sm font-semibold text-primary-dark transition-all duration-300 hover:bg-light-green"
          >
            Commercial Projects
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default FeaturedProjects;
