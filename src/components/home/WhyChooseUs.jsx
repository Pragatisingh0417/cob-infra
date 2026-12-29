
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Handshake,
  DraftingCompass,
  CalendarCheck,
  HardHat,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

const advantages = [
  {
    id: "01",
    icon: ShieldCheck,
    title: "Uncompromised Quality",
    description:
      "We focus on quality materials, attention to detail, and construction practices that prioritize durability and long-term value.",
  },
  {
    id: "02",
    icon: Handshake,
    title: "Transparent Approach",
    description:
      "Clear communication, thoughtful planning, and transparency throughout every stage of your construction journey.",
  },
  {
    id: "03",
    icon: DraftingCompass,
    title: "Innovative Designs",
    description:
      "Modern architectural solutions that bring together aesthetics, functionality, comfort, and your unique vision.",
  },
  {
    id: "04",
    icon: CalendarCheck,
    title: "Timely Execution",
    description:
      "Structured project planning and efficient management with a focus on meeting agreed project timelines.",
  },
  {
    id: "05",
    icon: HardHat,
    title: "Professional Expertise",
    description:
      "A professional and detail-oriented approach to residential and commercial construction, from concept to execution.",
  },
  {
    id: "06",
    icon: Leaf,
    title: "Sustainable Approach",
    description:
      "Thoughtful construction practices that encourage resource efficiency and create spaces designed for the future.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-light-green py-16 md:py-24 lg:py-28"
    >
      {/* Decorative Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border-[60px] border-primary/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 h-96 w-96 rounded-full border-[60px] border-primary/5"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              The COB Infra Advantage
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Why Choose{" "}
            <span className="text-primary-dark">
              COB Infra?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            More than construction. We believe in building
            lasting relationships through quality, trust,
            innovation, and a commitment to excellence.
          </p>

        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-green-100 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl lg:p-8"
              >

                {/* Icon and Number */}
                <div className="mb-7 flex items-center justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-light-green transition-all duration-300 group-hover:bg-primary-dark">

                    <Icon
                      size={32}
                      strokeWidth={1.6}
                      className="text-primary-dark transition-colors duration-300 group-hover:text-white"
                    />

                  </div>

                  <span className="font-heading text-5xl font-extrabold text-green-100 transition-colors duration-300 group-hover:text-primary/20">
                    {item.id}
                  </span>

                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-secondary transition-colors duration-300 group-hover:text-primary-dark">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mb-7 mt-4 text-sm leading-[1.9] text-gray-600 md:text-base">
                  {item.description}
                </p>

                {/* Animated Green Line */}
                <div className="mt-auto h-[3px] w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20" />

              </article>
            );
          })}

        </div>

        {/* Bottom Enquiry CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-green-100 bg-white p-7 shadow-sm md:mt-16 md:flex-row md:items-center md:p-10">

          <div>

            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-primary-dark">
              Start Your Journey
            </p>

            <h3 className="text-2xl font-bold text-secondary md:text-3xl">
              Have a project in mind?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              Let's discuss your vision and build something
              exceptional together.
            </p>

          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-primary-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg"
          >
            Let's Discuss Your Project

            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
