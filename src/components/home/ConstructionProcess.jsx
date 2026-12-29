
import { Link } from "react-router-dom";
import {
  MessagesSquare,
  ClipboardList,
  DraftingCompass,
  HardHat,
  KeyRound,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const processSteps = [
  {
    id: "01",
    icon: MessagesSquare,
    title: "Consultation",
    description:
      "We understand your vision, requirements, preferences, and project expectations.",
  },
  {
    id: "02",
    icon: ClipboardList,
    title: "Planning",
    description:
      "We define the project scope, budget, resources, and proposed construction timeline.",
  },
  {
    id: "03",
    icon: DraftingCompass,
    title: "Design",
    description:
      "We develop architectural concepts and functional designs aligned with your vision.",
  },
  {
    id: "04",
    icon: HardHat,
    title: "Construction",
    description:
      "We bring the approved plans to life with coordinated execution and attention to quality.",
  },
  {
    id: "05",
    icon: KeyRound,
    title: "Handover",
    description:
      "We review the completed project and prepare your space for the final handover.",
  },
];

const ConstructionProcess = () => {
  return (
    <section
      id="construction-process"
      className="overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              How We Work
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            From Vision{" "}
            <span className="text-primary-dark">
              to Reality.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Our structured construction process is designed
            to make your journey clear, organized, and
            collaborative from beginning to end.
          </p>

        </div>

        {/* Construction Timeline */}
        <div className="relative">

          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-12 hidden border-t-2 border-dashed border-green-200 lg:block"
          />

          {/* Mobile Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-12 left-10 top-12 border-l-2 border-dashed border-green-200 lg:hidden"
          />

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">

            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.id}
                  className="group relative flex items-start gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >

                  {/* Step Icon */}
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-green-200 bg-light-green transition-all duration-500 group-hover:border-primary-dark group-hover:bg-primary-dark group-hover:shadow-lg lg:h-24 lg:w-24">

                    <Icon
                      size={35}
                      strokeWidth={1.6}
                      className="text-primary-dark transition-colors duration-300 group-hover:text-white"
                    />

                    {/* Step Number */}
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-primary-dark text-[11px] font-bold text-white">
                      {step.id}
                    </span>

                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-1 lg:mt-6 lg:pt-0">

                    <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-primary-dark">
                      Step {step.id}
                    </p>

                    <h3 className="text-xl font-bold text-secondary transition-colors duration-300 group-hover:text-primary-dark">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.8] text-gray-600">
                      {step.description}
                    </p>

                  </div>

                </li>
              );
            })}

          </ol>

        </div>

        {/* Bottom Construction Content */}
        <div className="mt-16 grid items-center overflow-hidden rounded-2xl border border-green-100 bg-light-green md:mt-24 lg:grid-cols-2">

          {/* Left Side Image */}
          <div className="group relative h-[300px] overflow-hidden sm:h-[380px] lg:h-full lg:min-h-[420px]">

            <img
              src="/process/construction-process.jpg"
              alt="Construction professionals reviewing architectural plans"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

          </div>

          {/* Right Side Content */}
          <div className="p-7 sm:p-10 lg:p-12">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[3px] w-8 bg-primary" />

              <span className="text-xs font-bold uppercase tracking-[2px] text-primary-dark">
                Built with Purpose
              </span>

            </div>

            <h3 className="text-2xl font-bold leading-tight text-secondary sm:text-3xl lg:text-4xl">
              Every Great Structure
              Begins With a{" "}
              <span className="text-primary-dark">
                Plan.
              </span>
            </h3>

            <p className="mt-5 text-base leading-[1.9] text-gray-600">
              From the first conversation to the final
              handover, our approach focuses on clarity,
              coordination, and quality. We believe thoughtful
              planning is the foundation of every successful
              construction project.
            </p>

            {/* Process Benefits */}
            <div className="mt-6 space-y-4">

              {[
                "Clear Project Communication",
                "Structured Planning & Execution",
                "Attention to Quality & Detail",
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-primary-dark"
                  />

                  <span className="text-sm font-medium text-secondary">
                    {benefit}
                  </span>

                </div>
              ))}

            </div>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-md bg-primary-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg"
            >
              Start Your Project

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ConstructionProcess;
