import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Projects", path: "/#featured-projects" },
  { name: "Why Choose Us", path: "/#why-choose-us" },
  { name: "FAQs", path: "/#faq" },
  { name: "Contact Us", path: "/contact" },
];

const expertiseLinks = [
  {
    name: "Residential Projects",
    path: "/projects/residential",
  },
  {
    name: "Commercial Projects",
    path: "/projects/commercial",
  },
  {
    name: "Our Construction Process",
    path: "/#construction-process",
  },
  {
    name: "Request a Consultation",
    path: "/contact",
  },
];

// Replace with actual COB Infra contact details
const contactDetails = [
  {
    icon: MapPin,
    text: "Official office address",
    href: "",
  },
  {
    icon: Phone,
    text: "+91 XXXXX XXXXX",
    href: "",
  },
  {
    icon: Mail,
    text: "Official email address",
    href: "",
  },
  {
    icon: Clock,
    text: "Business hours",
    href: "",
  },
];

// Add official social media URLs
const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-green-100 bg-light-green">

      {/* Top CTA Section */}
      <div className="border-b border-green-200/60 bg-[#e4f1df]">

        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center lg:px-8 lg:py-14">

          <div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-primary-dark">
              Let's Build Together
            </p>

            <h2 className="text-2xl font-bold leading-tight text-secondary sm:text-3xl lg:text-4xl">
              Let's Build Something{" "}
              <span className="text-primary-dark">
                Extraordinary.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              Your dream project begins with a conversation.
            </p>

          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-primary-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg"
          >
            Get a Quote

            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </div>

      </div>

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.1fr] lg:gap-8">

          {/* Column 1 - Company Information */}
          <div>

            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >

              <img
                src="/logo/main-logo.jpeg"
                alt="COB Infra logo"
                className="h-16 w-16 rounded-full object-contain"
                loading="lazy"
              />

              <div>

                <p className="font-heading text-2xl font-extrabold tracking-tight text-secondary">
                  COB{" "}
                  <span className="text-primary-dark">
                    Infra
                  </span>
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-[1.5px] text-gray-600">
                  Building Your Future
                </p>

              </div>

            </Link>

            <p className="mt-6 max-w-sm text-sm leading-[1.9] text-gray-600">
              COB Infra is focused on creating thoughtfully
              designed residential and commercial spaces
              through quality construction, modern design,
              and a commitment to lasting value.
            </p>

            {/* Social Media */}
            <div className="mt-7">

              <p className="mb-4 text-sm font-bold text-secondary">
                Follow Us
              </p>

              <div className="flex flex-wrap items-center gap-3">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  // Hide icons until official URLs are added
                  if (!social.href) return null;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`COB Infra on ${social.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-green-200 bg-white text-primary-dark transition-all duration-300 hover:-translate-y-1 hover:border-primary-dark hover:bg-primary-dark hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}

                {!socialLinks.some((social) => social.href) && (
                  <p className="text-xs text-gray-500">
                    Social media links coming soon.
                  </p>
                )}

              </div>

            </div>

          </div>

          {/* Column 2 - Quick Links */}
          <div>

            <h3 className="text-lg font-bold text-secondary">
              Quick Links
            </h3>

            <div className="mb-6 mt-3 h-[3px] w-10 rounded-full bg-primary" />

            <ul className="space-y-4">

              {quickLinks.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-sm text-gray-600 transition-colors duration-300 hover:text-primary-dark"
                  >

                    <ChevronRight
                      size={15}
                      className="shrink-0 text-primary-dark transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span>{item.name}</span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Column 3 - Expertise Links */}
          <div>

            <h3 className="text-lg font-bold text-secondary">
              Our Expertise
            </h3>

            <div className="mb-6 mt-3 h-[3px] w-10 rounded-full bg-primary" />

            <ul className="space-y-4">

              {expertiseLinks.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="group flex items-start gap-2 text-sm leading-relaxed text-gray-600 transition-colors duration-300 hover:text-primary-dark"
                  >

                    <ChevronRight
                      size={15}
                      className="mt-0.5 shrink-0 text-primary-dark transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span>{item.name}</span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Column 4 - Contact Information */}
          <div>

            <h3 className="text-lg font-bold text-secondary">
              Get in Touch
            </h3>

            <div className="mb-6 mt-3 h-[3px] w-10 rounded-full bg-primary" />

            <div className="space-y-5">

              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    className="flex items-start gap-3"
                  >

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-green-100 bg-white">

                      <Icon
                        size={17}
                        strokeWidth={1.8}
                        className="text-primary-dark"
                      />

                    </div>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-all pt-1.5 text-sm leading-relaxed text-gray-600 transition-colors hover:text-primary-dark"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <p className="break-words pt-1.5 text-sm leading-relaxed text-gray-600">
                        {item.text}
                      </p>
                    )}

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Copyright Section */}
      <div className="border-t border-green-100 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center md:flex-row md:text-left lg:px-8">

          <p className="text-xs leading-relaxed text-gray-500 sm:text-sm">
            © {currentYear} COB Infra. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">

            <p className="text-xs text-gray-500 sm:text-sm">
              Designed &amp; Developed by{" "}

              <a
                href="https://coefficientsoft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-dark transition-colors hover:text-green-800 hover:underline"
              >
                CoefficientSoft
              </a>

            </p>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="group flex h-10 w-10 items-center justify-center rounded-md bg-primary-dark text-white transition-all duration-300 hover:bg-green-800 hover:shadow-md"
            >

              <ArrowUp
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />

            </button>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
