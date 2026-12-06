
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiTarget,
  FiUsers,
  FiPrinter,
  FiAward,
} from "react-icons/fi";

const About = () => {
  const values = [
    {
      icon: FiTarget,
      title: "Quality Focus",
      description:
        "We focus on delivering clean, professional printing that represents your ideas the right way.",
    },
    {
      icon: FiUsers,
      title: "Customer First",
      description:
        "We welcome printing requirements from individuals, businesses and organizations.",
    },
    {
      icon: FiPrinter,
      title: "Multiple Solutions",
      description:
        "From promotional materials to business essentials, we offer different printing solutions under one roof.",
    },
    {
      icon: FiAward,
      title: "Attention to Detail",
      description:
        "Every printing requirement deserves care, clarity and attention to its specifications.",
    },
  ];

  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="bg-[#17172F] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            About RL Printers
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Bringing Your Ideas
            <span className="block text-orange-400">
              To Life Through Print.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Professional printing solutions for businesses, brands,
            organizations and individuals. We help turn your ideas
            into printed materials that make an impression.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#17172F] sm:text-4xl">
              Printing Solutions Built Around Your Needs.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              RL Printers is a professional printing service provider
              focused on helping customers bring their printing
              requirements to life.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you need promotional banners, posters,
              business cards, pamphlets or bulk offset printing,
              we aim to make the process straightforward and
              focused on your requirements.
            </p>

            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#37317F] px-6 py-4 font-semibold text-white transition hover:bg-[#29245F]"
            >
              Explore Our Services
              <FiArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-[#F36B21]/30" />

            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#37317F] to-[#17172F] p-9 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

              <div className="relative">
                <FiPrinter className="text-orange-400" size={48} />

                <h3 className="mt-8 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Your Ideas.
                  <span className="block text-orange-400">
                    Our Printing Solutions.
                  </span>
                </h3>
              </div>

              <p className="relative mt-10 max-w-sm leading-7 text-white/70">
                From a single print requirement to larger business
                projects, every requirement matters.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#F8F8FB] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
              What Matters To Us
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#17172F] sm:text-4xl">
              Our Approach to Printing
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              We believe a good printing experience starts with
              understanding what the customer actually needs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#17172F]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Services */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
                What We Do
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#17172F] sm:text-4xl">
                One Place for Your Printing Requirements.
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                We offer a range of printing services designed
                for different personal and business requirements.
                Explore our services and tell us what you need.
              </p>

              <Link
                to="/services"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-[#37317F] hover:text-[#F36B21]"
              >
                View All Services
                <FiArrowRight />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "Flex Printing",
                "Banner Printing",
                "Poster Printing",
                "Pamphlet Printing",
                "Business Cards",
                "Offset Printing",
              ].map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-xl bg-[#F8F8FB] p-5"
                >
                  <FiCheckCircle className="shrink-0 text-[#F36B21]" size={20} />
                  <span className="font-semibold text-[#17172F]">
                    {service}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="mb-8 bg-[#37317F] px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let's Bring Your Next Idea to Print.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
            Have a printing requirement? Get in touch with us
            and let's discuss your project.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#F36B21] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            Get in Touch
            <FiArrowRight size={19} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
