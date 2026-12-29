
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Minus,
  MessagesSquare,
  ArrowUpRight,
} from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "What services does COB Infra provide?",
    answer:
      "COB Infra focuses on residential and commercial construction, architectural design, project planning, and infrastructure solutions. Our approach combines functionality, modern design, and quality construction.",
  },
  {
    id: 2,
    question: "How much does a construction project cost?",
    answer:
      "The cost of a construction project depends on several factors, including the project size, location, material selection, architectural design, and specific requirements. Contact our team to discuss your requirements and receive a suitable estimate.",
  },
  {
    id: 3,
    question: "How long does a construction project take?",
    answer:
      "Construction timelines vary depending on the project size, design complexity, site conditions, required approvals, and material availability. A proposed timeline can be discussed during the project planning stage.",
  },
  {
    id: 4,
    question: "Can I customize my building design?",
    answer:
      "Your design preferences, lifestyle requirements, budget, and functional needs can be discussed during the consultation and planning stages to develop a design aligned with your vision.",
  },
  {
    id: 5,
    question: "Do you undertake commercial construction projects?",
    answer:
      "COB Infra focuses on both residential and commercial construction projects. Contact our team to discuss your specific commercial development requirements.",
  },
  {
    id: 6,
    question: "How do I get a quotation for my project?",
    answer:
      "You can submit an enquiry through our website or contact our team directly. Share your project location, requirements, approximate area, and budget to help us understand your project and prepare an estimate.",
  },
  {
    id: 7,
    question: "How can I track my construction progress?",
    answer:
      "Project communication, progress updates, and reporting arrangements can be discussed during the initial planning stage to ensure clarity throughout the construction journey.",
  },
  {
    id: 8,
    question: "How do I get started with COB Infra?",
    answer:
      "Simply contact our team through the enquiry form or Contact Us page. We can discuss your vision, understand your requirements, and explore the next steps for your project.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((prev) =>
      prev === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      className="overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[2px] text-primary-dark sm:text-sm">
              Frequently Asked Questions
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Everything You{" "}
            <span className="text-primary-dark">
              Need to Know.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Find answers to common questions about our
            services, construction process, and how we
            can help bring your vision to life.
          </p>

        </div>

        {/* Main FAQ Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-14">

          {/* Left Side - Enquiry Card */}
          <div className="overflow-hidden rounded-2xl border border-green-100 bg-light-green lg:sticky lg:top-28">

            <div className="p-7 sm:p-9">

              {/* Icon */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">

                <MessagesSquare
                  size={32}
                  strokeWidth={1.6}
                  className="text-primary-dark"
                />

              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-primary-dark">
                We're Here to Help
              </p>

              <h3 className="text-2xl font-bold leading-tight text-secondary sm:text-3xl">
                Still Have Questions?
              </h3>

              <p className="mt-4 text-sm leading-[1.9] text-gray-600 md:text-base">
                Every project is unique. Connect with
                our team to discuss your requirements
                and explore the right construction
                solutions for your needs.
              </p>

              <Link
                to="/contact"
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-md bg-primary-dark px-5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg"
              >
                Talk to Our Team

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>

            </div>

            {/* Enquiry Image */}
            <div className="group h-52 overflow-hidden sm:h-60">

              <img
                src="/faq/construction-planning.jpg"
                alt="Architectural plans and construction planning"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

            </div>

          </div>

          {/* Right Side - FAQ Accordion */}
          <div className="space-y-4">

            {faqData.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={item.id}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-primary/40 bg-light-green shadow-sm"
                      : "border-gray-200 bg-white hover:border-primary/40"
                  }`}
                >

                  {/* FAQ Question */}
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => toggleFAQ(index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                    >

                      <div className="flex items-center gap-4">

                        {/* Question Number */}
                        <span className="hidden text-sm font-bold text-primary-dark sm:block">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Question Text */}
                        <span
                          className={`text-sm font-semibold leading-relaxed transition-colors duration-300 sm:text-base ${
                            isOpen
                              ? "text-primary-dark"
                              : "text-secondary"
                          }`}
                        >
                          {item.question}
                        </span>

                      </div>

                      {/* Plus / Minus Icon */}
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "bg-primary-dark text-white"
                            : "bg-light-green text-primary-dark"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={19} />
                        ) : (
                          <Plus size={19} />
                        )}
                      </span>

                    </button>
                  </h3>

                  {/* Animated Answer */}
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-button-${item.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <div className="mx-5 border-t border-green-200 px-0 pb-6 pt-5 sm:mx-6 sm:pl-9">

                        <p className="text-sm leading-[1.9] text-gray-600 md:text-base">
                          {item.answer}
                        </p>

                      </div>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQ;
