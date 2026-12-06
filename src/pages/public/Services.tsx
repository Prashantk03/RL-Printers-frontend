
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { services } from "../../data/services";

const Services = () => {
  return (
    <div className="bg-white">

      {/* Page Hero */}
      <section className="bg-[#17172F] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            What We Offer
          </span>

          <h1 className="mt-5 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Printing Solutions
            <span className="block text-orange-400">For Every Need.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            From everyday business essentials to large-format promotional
            printing, explore our range of professional printing services.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
              Our Services
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#17172F] sm:text-4xl">
              Find the Right Printing Solution
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Choose a service that matches your requirement. Our team can
              help you discuss specifications and request a quotation.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-[#17172F]">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    to="/request-quote"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#37317F] transition hover:text-[#F36B21]"
                  >
                    Request a Quote
                    <FiArrowRight className="transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Requirements CTA */}
      <section className="bg-[#F8F8FB] px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-white p-8 shadow-sm sm:p-12 lg:flex-row">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#17172F] sm:text-3xl">
              Have a Custom Printing Requirement?
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Tell us what you need. We'll help you find the right printing
              solution for your project.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-[#F36B21]" />
                Business & Personal
              </span>

              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-[#F36B21]" />
                Bulk Requirements
              </span>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#37317F] px-7 py-4 font-semibold text-white transition hover:bg-[#29245F]"
          >
            Discuss Your Requirement
            <FiArrowRight size={19} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Services;
