
import { Link } from "react-router-dom";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

const CTASection = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#37317F] px-7 py-14 sm:px-12 sm:py-16 lg:px-16">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F36B21]/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              Let's Get Printing
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Have a Project in Mind?
              <span className="block text-orange-300">
                Let's Make It Happen.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
              From business essentials to large-format printing,
              let's bring your ideas to life with quality printing.
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#F36B21] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Request a Quote
              <FiArrowRight size={19} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <FiMessageCircle size={19} />
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
