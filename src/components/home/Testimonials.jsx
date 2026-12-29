
import { useState, useEffect } from "react";
import {
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

// Demo testimonials — replace with genuine client reviews
const testimonials = [
  {
    id: 1,
    name: "Client Name 01",
    project: "Residential Project",
    image: "public/testimonials/client-1.jpg",
    rating: 5,
    review:
      "The team understood our vision and paid attention to every detail throughout the construction process. We truly appreciated their professional approach and communication.",
  },
  {
    id: 2,
    name: "Client Name 02",
    project: "Commercial Project",
    image: "public/testimonials/client-2.jpg",
    rating: 5,
    review:
      "From planning to execution, the entire process was well organized. The team's communication and attention to detail made a difference throughout our journey.",
  },
  {
    id: 3,
    name: "Client Name 03",
    project: "Luxury Villa",
    image: "public/testimonials/client-3.jpg",
    rating: 5,
    review:
      "A wonderful experience working with a team that understands the importance of quality, functionality, and modern design. We appreciated their thoughtful approach.",
  },
  {
    id: 4,
    name: "Client Name 04",
    project: "Residential Project",
    image: "public/testimonials/client-1.jpg",
    rating: 5,
    review:
      "We appreciated the collaborative approach and clear communication throughout our project. Every stage was handled with care and attention to detail.",
  },
  {
    id: 5,
    name: "Client Name 05",
    project: "Commercial Development",
    image: "public/testimonials/client-3.jpg",
    rating: 5,
    review:
      "The team focused on understanding our business requirements and creating a functional space aligned with our expectations.",
  },
];

const getCardsPerView = () => {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [cardsPerView, setCardsPerView] =
    useState(getCardsPerView);

  const [isHovered, setIsHovered] = useState(false);

  const [hasFocus, setHasFocus] = useState(false);

  const [isPaused, setIsPaused] = useState(
    () =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
  );

  const maxIndex = Math.max(
    0,
    testimonials.length - cardsPerView
  );

  // Responsive cards
  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  // Keep active index within available slides
  useEffect(() => {
    setActiveIndex((prev) =>
      Math.min(prev, maxIndex)
    );
  }, [maxIndex]);

  // Autoplay
  useEffect(() => {
    if (
      isHovered ||
      hasFocus ||
      isPaused ||
      maxIndex === 0
    ) {
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev >= maxIndex ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, hasFocus, isPaused, maxIndex]);

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= maxIndex ? 0 : prev + 1
    );
  };

  const handlePrevious = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? maxIndex : prev - 1
    );
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-light-green py-16 md:py-24 lg:py-28"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border-[60px] border-primary/5"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              Client Experiences
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Built on Trust.

            <span className="mt-2 block text-primary-dark">
              Backed by Experience.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Discover what our clients have to say
            about their journey with COB Infra,
            from the first conversation to the
            final result.
          </p>

        </div>

        {/* Testimonial Carousel */}
        <div
          role="region"
          aria-label="Client testimonials carousel"
          aria-roledescription="carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setHasFocus(false);
            }
          }}
        >

          <div className="overflow-hidden py-3">

            {/* Sliding Track */}
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out motion-reduce:transition-none"
              style={{
                transform: `translateX(-${
                  activeIndex * (100 / cardsPerView)
                }%)`,
              }}
            >

              {testimonials.map((item, index) => (
                <div
                  key={item.id}
                  aria-hidden={
                    index < activeIndex ||
                    index >= activeIndex + cardsPerView
                  }
                  className="shrink-0 px-3"
                  style={{
                    width: `${100 / cardsPerView}%`,
                  }}
                >

                  {/* Review Card */}
                  <article className="group flex h-full flex-col rounded-xl border border-green-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg sm:p-8">

                    {/* Quote and Rating */}
                    <div className="mb-6 flex items-center justify-between">

                      <Quote
                        size={48}
                        strokeWidth={1.3}
                        className="fill-light-green text-primary/30"
                      />

                      <div
                        className="flex items-center gap-1"
                        aria-label={`${item.rating} out of 5 stars`}
                      >

                        {Array.from({
                          length: 5,
                        }).map((_, index) => (
                          <Star
                            key={index}
                            size={16}
                            aria-hidden="true"
                            className={
                              index < item.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200"
                            }
                          />
                        ))}

                      </div>

                    </div>

                    {/* Review Text */}
                    <blockquote className="mb-8 flex-1 text-sm leading-[1.9] text-gray-600 md:text-base">
                      &ldquo;{item.review}&rdquo;
                    </blockquote>

                    {/* Client Details */}
                    <div className="flex items-center gap-4 border-t border-gray-100 pt-6">

                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-light-green text-lg font-bold text-primary-dark">
                          {getInitials(item.name)}
                        </div>
                      )}

                      <div>

                        <h3 className="text-base font-bold text-secondary">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs font-medium text-primary-dark sm:text-sm">
                          {item.project}
                        </p>

                      </div>

                    </div>

                  </article>

                </div>
              ))}

            </div>

          </div>

          {/* Carousel Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:mt-10">

            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous testimonial"
              disabled={maxIndex === 0}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-green-200 bg-white text-primary-dark transition-all duration-300 hover:border-primary-dark hover:bg-primary-dark hover:text-white disabled:opacity-40"
            >
              <ChevronLeft size={23} />
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-1">

              {Array.from({
                length: maxIndex + 1,
              }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial group ${index + 1}`}
                  aria-current={
                    activeIndex === index
                      ? "true"
                      : undefined
                  }
                  className="flex h-8 items-center justify-center px-1"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-7 bg-primary-dark"
                        : "w-2.5 bg-green-200 hover:bg-primary"
                    }`}
                  />
                </button>
              ))}

            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              disabled={maxIndex === 0}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-green-200 bg-white text-primary-dark transition-all duration-300 hover:border-primary-dark hover:bg-primary-dark hover:text-white disabled:opacity-40"
            >
              <ChevronRight size={23} />
            </button>

            {/* Pause / Play Autoplay */}
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Play testimonials"
                  : "Pause testimonials"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary-dark transition-colors hover:bg-white"
            >
              {isPaused ? (
                <Play size={18} />
              ) : (
                <Pause size={18} />
              )}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
