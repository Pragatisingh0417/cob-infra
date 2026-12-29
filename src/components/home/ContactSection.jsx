
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  location: "",
  budget: "",
  message: "",
  consent: false,
};

// Replace with actual client contact details
const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 XXXXX XXXXX",
    href: "",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "Your official email",
    href: "",
  },
  {
    icon: MapPin,
    title: "Visit Our Office",
    value: "Your office address",
    href: "",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Your working hours",
    href: "",
  },
];

const projectTypes = [
  "Residential Construction",
  "Commercial Construction",
  "Architectural Design",
  "Other",
];

const budgets = [
  "Below ₹25 Lakhs",
  "₹25 Lakhs - ₹50 Lakhs",
  "₹50 Lakhs - ₹1 Crore",
  "₹1 Crore - ₹2 Crores",
  "Above ₹2 Crores",
  "Not Decided Yet",
];

const ContactSection = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setStatus(null);
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.projectType) {
      newErrors.projectType = "Please select a project type.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Please enter your project location.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message =
        "Please provide at least 10 characters about your project.";
    }

    if (!formData.consent) {
      newErrors.consent =
        "Please provide consent to be contacted.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit enquiry
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);
    setStatus(null);

    try {
      const apiUrl = import.meta.env.VITE_ENQUIRY_API_URL;

      // Prevent false success before backend integration
      if (!apiUrl) {
        throw new Error(
          "The enquiry service is not connected yet. Please contact our team directly."
        );
      }

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          phone: `+91${formData.phone.trim()}`,
          email: formData.email.trim(),
          location: formData.location.trim(),
          message: formData.message.trim(),
          source: "Homepage Enquiry",
        }),
      });

      if (!response.ok) {
        throw new Error(
          "Unable to submit your enquiry. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will be in touch.",
      });

      setFormData({ ...initialForm });
      setErrors({});
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg border bg-white px-4 py-3.5
    text-sm text-secondary outline-none
    transition-all duration-300
    placeholder:text-gray-400
    focus:border-primary focus:ring-2 focus:ring-primary/15
    ${
      errors[field]
        ? "border-red-400"
        : "border-gray-200"
    }`;

  return (
    <section
      id="contact-section"
      className="relative scroll-mt-20 overflow-hidden bg-light-green py-16 md:py-24 lg:py-28"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border-[60px] border-primary/5"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-[3px] w-8 bg-primary" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-primary-dark sm:text-sm">
              Let's Build Together
            </span>

            <span className="h-[3px] w-8 bg-primary" />

          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-secondary sm:text-4xl lg:text-5xl">
            Your Vision.{" "}
            <span className="text-primary-dark">
              Our Expertise.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            Take the first step towards your dream
            construction project. Share your requirements
            and let's explore the possibilities together.
          </p>

        </div>

        {/* Main Contact Layout */}
        <div className="grid overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Side - Contact Information */}
          <div className="relative flex flex-col overflow-hidden bg-[#e4f1df]">

            <div className="relative z-10 p-7 sm:p-10 lg:p-12">

              <p className="mb-4 text-xs font-bold uppercase tracking-[2px] text-primary-dark">
                Get in Touch
              </p>

              <h3 className="text-3xl font-bold leading-tight text-secondary lg:text-4xl">
                Let's Discuss Your Project.
              </h3>

              <p className="mt-5 text-sm leading-[1.9] text-gray-600 md:text-base">
                Whether you're planning your dream home
                or a commercial development, our team
                is here to understand your requirements
                and guide you through the next steps.
              </p>

              {/* Contact Details */}
              <div className="mt-9 space-y-6">

                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="group flex items-start gap-4"
                    >

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm transition-all duration-300 group-hover:bg-primary-dark">

                        <Icon
                          size={22}
                          strokeWidth={1.7}
                          className="text-primary-dark transition-colors group-hover:text-white"
                        />

                      </div>

                      <div>

                        <h4 className="text-sm font-bold text-secondary">
                          {item.title}
                        </h4>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 block break-words text-sm leading-relaxed text-gray-600 hover:text-primary-dark"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 break-words text-sm leading-relaxed text-gray-600">
                            {item.value}
                          </p>
                        )}

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* Contact Image */}
            <div className="group relative mt-auto h-56 overflow-hidden sm:h-64">

              <img
                src="/contact/contact-building.jpg"
                alt="Architectural building model and construction planning"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

            </div>

          </div>

          {/* Right Side - Enquiry Form */}
          <div className="p-6 sm:p-10 lg:p-12">

            <h3 className="text-2xl font-bold text-secondary md:text-3xl">
              Request a Consultation
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Fill in the details below to tell us
              about your upcoming project.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8"
            >

              <fieldset
                disabled={isSubmitting}
                className="min-w-0 space-y-6"
              >

                <div className="grid gap-6 sm:grid-cols-2">

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Full Name <span className="text-primary-dark">*</span>
                    </label>

                    <input
                      id="enquiry-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      aria-invalid={!!errors.name}
                      className={inputClass("name")}
                    />

                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Phone Number <span className="text-primary-dark">*</span>
                    </label>

                    <div className="relative">

                      <span className="absolute left-4 top-1/2 -translate-y-1/2 border-r border-gray-200 pr-3 text-sm font-medium text-gray-600">
                        +91
                      </span>

                      <input
                        id="enquiry-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        autoComplete="tel-national"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        aria-invalid={!!errors.phone}
                        className={`${inputClass("phone")} pl-16`}
                      />

                    </div>

                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Email Address <span className="text-primary-dark">*</span>
                    </label>

                    <input
                      id="enquiry-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      aria-invalid={!!errors.email}
                      className={inputClass("email")}
                    />

                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="enquiry-project"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Project Type <span className="text-primary-dark">*</span>
                    </label>

                    <select
                      id="enquiry-project"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      aria-invalid={!!errors.projectType}
                      className={inputClass("projectType")}
                    >
                      <option value="">Select project type</option>

                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    {errors.projectType && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  {/* Project Location */}
                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Project Location <span className="text-primary-dark">*</span>
                    </label>

                    <input
                      id="enquiry-location"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City / Project location"
                      required
                      maxLength={200}
                      aria-invalid={!!errors.location}
                      className={inputClass("location")}
                    />

                    {errors.location && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  {/* Approximate Budget */}
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="mb-2 block text-sm font-semibold text-secondary"
                    >
                      Approximate Budget
                    </label>

                    <select
                      id="enquiry-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={inputClass("budget")}
                    >
                      <option value="">Select your budget</option>

                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* Project Requirements */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="mb-2 block text-sm font-semibold text-secondary"
                  >
                    Project Requirements <span className="text-primary-dark">*</span>
                  </label>

                  <textarea
                    id="enquiry-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    maxLength={2000}
                    required
                    aria-invalid={!!errors.message}
                    placeholder="Tell us about your project, approximate area, design preferences, and requirements..."
                    className={`${inputClass("message")} resize-y`}
                  />

                  <div className="mt-1 flex justify-between gap-2">

                    <p className="text-xs text-red-600">
                      {errors.message}
                    </p>

                    <span className="text-xs text-gray-400">
                      {formData.message.length}/2000
                    </span>

                  </div>
                </div>

                {/* Consent Checkbox */}
                <div>

                  <label className="flex cursor-pointer items-start gap-3">

                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-primary-dark"
                    />

                    <span className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                      I agree to be contacted by COB Infra
                      regarding my project enquiry.
                    </span>

                  </label>

                  {errors.consent && (
                    <p className="mt-2 text-xs text-red-600">
                      {errors.consent}
                    </p>
                  )}

                </div>

                {/* Submission Status */}
                {status && (
                  <div
                    role={status.type === "error" ? "alert" : "status"}
                    className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
                      status.type === "success"
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={20} className="shrink-0" />
                    ) : (
                      <AlertCircle size={20} className="shrink-0" />
                    )}

                    <span>{status.message}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-primary-dark px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {isSubmitting ? (
                    <>
                      <LoaderCircle
                        size={20}
                        className="animate-spin"
                      />
                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Enquiry

                      <ArrowUpRight
                        size={20}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </>
                  )}

                </button>

              </fieldset>

              {/* Privacy Information */}
              <div className="mt-5 flex items-center justify-center gap-2">

                <LockKeyhole
                  size={14}
                  className="shrink-0 text-primary-dark"
                />

                <p className="text-center text-xs text-gray-500">
                  Your information is used to respond to your enquiry.
                </p>

              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
