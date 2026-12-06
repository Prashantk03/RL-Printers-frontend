
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { services } from "../../../data/services";

const ServicesPreview = () => {
  return (
    <section className="bg-[#F7F7FA] py-20 sm:py-24">

      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#37317F]/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#37317F]">
            <span className="h-2 w-2 rounded-full bg-[#F36B21]" />
            What We Offer
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Printing Solutions
            <span className="block text-[#37317F]">
              For Every Need.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            From everyday business essentials to large-format
            advertising, explore our range of professional
            printing solutions.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Service Image */}
              <div className="relative h-56 overflow-hidden bg-gray-100">

                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />

                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#37317F]">
                  RL Printers
                </span>

              </div>

              {/* Service Content */}
              <div className="p-6">

                <div className="flex items-start justify-between gap-3">

                  <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-[#37317F]">
                    {service.title}
                  </h3>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#37317F]/5 text-[#37317F] transition duration-300 group-hover:bg-[#F36B21] group-hover:text-white">
                    <FiArrowUpRight size={19} />
                  </div>

                </div>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-500">
                  {service.description}
                </p>

                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#37317F] transition-colors hover:text-[#F36B21]"
                >
                  Explore Service
                  <FiArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </div>
          ))}

        </div>

        {/* View All Services */}
        <div className="mt-14 text-center">

          <Link
            to="/services"
            className="inline-flex items-center gap-3 rounded-lg bg-[#37317F] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#37317F]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#F36B21]"
          >
            Explore All Services
            <FiArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default ServicesPreview;
