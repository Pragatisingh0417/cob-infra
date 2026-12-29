
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Building2,
  House,
  ShieldCheck,
  Leaf,
} from "lucide-react";

const AboutSection = () => {
  const features = [
    "Quality Construction",
    "Innovative Architecture",
    "Transparent Communication",
    "Client-Centric Approach",
  ];

  const highlights = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description: "Focused on quality and durability",
    },
    {
      icon: House,
      title: "Residential",
      description: "Spaces designed for modern living",
    },
    {
      icon: Building2,
      title: "Commercial",
      description: "Functional business environments",
    },
    {
      icon: Leaf,
      title: "Modern Design",
      description: "Thoughtful and innovative spaces",
    },
  ];

  return (
    <section
      id="about-section"
      className="scroll-mt-20 overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Main About Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Side - Image */}
          <div className="relative px-2 pb-5 sm:px-5">

            {/* Decorative Background */}
            <div className="absolute bottom-0 left-0 h-[85%] w-[85%] rounded-sm bg-light-green" />

            {/* Decorative Border */}
            <div className="absolute -right-1 -top-4 hidden h-32 w-32 rounded-sm border-r-2 border-t-2 border-primary sm:block" />

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-sm">
              <img
                src="/about/about-building.jpg"
                alt="Contemporary residential architecture"
                loading="lazy"
                className="h-[380px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[480px] lg:h-[540px]"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-0 right-0 flex items-center gap-4 rounded-sm border border-gray-100 bg-white px-5 py-5 shadow-xl sm:px-7">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-light-green">
                <Building2
                  size={30}
                  className="text-primary-dark"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Built with
                </p>

                <h3 className="text-xl font-bold text-secondary">
                  Excellence.
                </h3>
              </div>

            </div>
          </div>

          {/* Right Side - Content */}
          <div>

            {/* Section Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-primary" />

              <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
                About COB Infra
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-secondary sm:text-4xl lg:text-5xl">
              Building Spaces.

              <span className="mt-2 block text-primary-dark">
                Creating Possibilities.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 text-base leading-[1.9] text-gray-600">
              At COB Infra, we believe every structure begins
              with a vision. We bring that vision to life through
              thoughtful planning, innovative design, and quality
              construction.
            </p>

            <p className="mt-4 text-base leading-[1.9] text-gray-600">
              From residential homes to commercial developments,
              our approach focuses on functionality, durability,
              and modern aesthetics. We aim to create spaces that
              meet today's needs while embracing tomorrow's
              possibilities.
            </p>

            {/* Features */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-primary-dark"
                  />

                  <span className="text-sm font-medium text-secondary">
                    {feature}
                  </span>
                </div>
              ))}

            </div>

            {/* About Button */}
            <Link
              to="/about"
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-md bg-primary-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-secondary hover:shadow-lg"
            >
              Discover Our Story

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>

        {/* Bottom Highlights */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-gray-200 pt-10 md:mt-20 lg:grid-cols-4">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group flex flex-col items-center rounded-md p-4 text-center transition-all duration-300 hover:bg-light-green"
              >

                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-light-green transition-colors duration-300 group-hover:bg-white">

                  <Icon
                    size={30}
                    strokeWidth={1.6}
                    className="text-primary-dark"
                  />

                </div>

                <h3 className="text-base font-bold text-secondary md:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-gray-500 md:text-sm">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
