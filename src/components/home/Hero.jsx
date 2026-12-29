
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );

    const handleChange = () => {
      setShowVideo(mediaQuery.matches);
    };

    handleChange();

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <section
      className="relative isolate flex min-h-[85svh]
      w-full items-center overflow-hidden bg-secondary
      md:min-h-[calc(100svh-80px)]"
    >
      {/* Background Image */}
      <img
        src="/banner/banner-2.jpg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Background Video - Tablet and Desktop */}
      {showVideo && (
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          poster="/banner/hero-mobile.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/banner/hero-video.mp4"
            type="video/mp4"
          />
        </video>
      )}

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r
        from-black/85 via-black/50 to-black/20"
      />

      {/* Bottom Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t
        from-black/40 to-transparent"
      />

      {/* Banner Content */}
      <div
        className="relative z-10 mx-auto w-full max-w-7xl
        px-6 py-20 md:px-10 lg:px-12"
      >
        <div className="max-w-3xl">

          {/* Subtitle */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[3px] w-10 bg-primary" />

            <span
              className="text-xs font-semibold uppercase
              tracking-[3px] text-white md:text-sm"
            >
              Welcome to COB Infra
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl font-extrabold leading-[1.15]
            tracking-tight text-white sm:text-5xl
            md:text-6xl lg:text-7xl"
          >
            Building Dreams.

            <span className="mt-2 block text-primary">
              Creating Landmarks.
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-6 max-w-xl text-base leading-relaxed
            text-gray-200 md:text-lg lg:text-xl"
          >
            Transforming your vision into exceptional spaces
            through innovative design, quality construction,
            and trusted infrastructure solutions.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <Link
              to="/projects/residential"
              className="group inline-flex items-center
              justify-center gap-3 rounded-md bg-primary-dark
              px-6 py-4 text-sm font-semibold text-white
              transition-all duration-300
              hover:bg-primary hover:shadow-lg md:px-8"
            >
              Explore Projects

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center
              rounded-md border border-white/70
              bg-white/5 px-6 py-4 text-sm font-semibold
              text-white backdrop-blur-sm
              transition-all duration-300
              hover:bg-white hover:text-secondary md:px-8"
            >
              Contact Us
            </Link>

          </div>

          {/* Project Categories */}
          <div
            className="mt-12 flex flex-wrap items-center
            gap-4 text-xs font-medium uppercase
            tracking-widest text-gray-200 md:text-sm"
          >
            <span>Residential</span>

            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            <span>Commercial</span>

            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            <span>Infrastructure</span>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about-section"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-20
        hidden -translate-x-1/2 flex-col items-center
        gap-2 text-white md:flex"
      >
        <span className="text-[10px] uppercase tracking-[3px]">
          Scroll Down
        </span>

        <ArrowDown
          size={20}
          className="motion-safe:animate-bounce"
        />
      </a>
    </section>
  );
};

export default Hero;
