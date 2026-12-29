
import { Link } from "react-router-dom";
import {
  House,
  Building2,
  ArrowUpRight,
  Check,
} from "lucide-react";

const expertiseData = [
  {
    id: "01",
    category: "Residential",
    title: "Residential Projects",
    image: "/expertise/residential.jpg",
    icon: House,
    description:
      "Creating beautiful and functional homes that reflect your lifestyle, aspirations, and vision for modern living.",
    features: [
      "Independent Houses",
      "Luxury Villas",
      "Residential Apartments",
    ],
    link: "/projects/residential",
    buttonText: "Explore Residential",
  },
  {
    id: "02",
    category: "Commercial",
    title: "Commercial Projects",
    image: "/expertise/commercial.jpg",
    icon: Building2,
    description:
      "Developing innovative and functional commercial spaces designed to support business growth and modern requirements.",
    features: [
      "Office Buildings",
      "Retail Spaces",
      "Commercial Complexes",
    ],
    link: "/projects/commercial",
    buttonText: "Explore Commercial",
  },
];

const Expertise = () => {
  return (
    <section className="overflow-hidden bg-light-green py-16 md:py-24 lg:py-28">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              Our Expertise
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Building Beyond{" "}
            <span className="text-primary-dark">
              Expectations.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            From dream homes to dynamic commercial spaces,
            we bring thoughtful design, quality construction,
            and modern solutions together.
          </p>

        </div>

        {/* Expertise Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">

          {expertiseData.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-green-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Card Image */}
                <div className="relative h-[260px] overflow-hidden sm:h-[320px] lg:h-[350px]">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Floating Icon */}
                  <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-lg bg-white shadow-md transition-all duration-300 group-hover:bg-primary-dark">

                    <Icon
                      size={28}
                      strokeWidth={1.7}
                      className="text-primary-dark transition-colors group-hover:text-white"
                    />

                  </div>

                  {/* Category Label */}
                  <div className="absolute bottom-5 right-5 rounded-md bg-white px-4 py-2 shadow-sm">

                    <span className="text-xs font-semibold uppercase tracking-widest text-primary-dark">
                      {item.category}
                    </span>

                  </div>

                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">

                  <div className="mb-4 flex items-center gap-3">

                    <span className="text-sm font-bold text-primary-dark">
                      {item.id}
                    </span>

                    <span className="h-px w-8 bg-primary" />

                    <span className="text-xs font-semibold uppercase tracking-[2px] text-gray-500">
                      Our Expertise
                    </span>

                  </div>

                  <h3 className="text-2xl font-bold text-secondary transition-colors group-hover:text-primary-dark lg:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.9] text-gray-600 md:text-base">
                    {item.description}
                  </p>

                  {/* Features */}
                  <div className="mb-7 mt-6 space-y-3">

                    {item.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >

                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-light-green">

                          <Check
                            size={14}
                            strokeWidth={2.5}
                            className="text-primary-dark"
                          />

                        </div>

                        <span className="text-sm font-medium text-gray-600">
                          {feature}
                        </span>

                      </div>
                    ))}

                  </div>

                  {/* Explore Button */}
                  <div className="mt-auto border-t border-gray-100 pt-6">

                    <Link
                      to={item.link}
                      className="flex items-center justify-between gap-3 font-semibold text-primary-dark transition-colors hover:text-secondary"
                    >

                      <span>{item.buttonText}</span>

                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-green-200 bg-light-green transition-all duration-300 group-hover:border-primary-dark group-hover:bg-primary-dark group-hover:text-white">

                        <ArrowUpRight size={21} />

                      </span>

                    </Link>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Expertise;
