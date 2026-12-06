
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

const featuredItems = [
  {
    title: "Flex Printing",
    category: "Large Format",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=900",
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Business Cards",
    category: "Business Essentials",
    image:
      "https://images.unsplash.com/photo-1634942536790-253b9f2c6e0b?w=800",
    className: "",
  },
  {
    title: "Poster Printing",
    category: "Promotional Prints",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800",
    className: "",
  },
  {
    title: "Pamphlet Printing",
    category: "Marketing Materials",
    image:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800",
    className: "",
  },
  {
    title: "Offset Printing",
    category: "Commercial Printing",
    image:
      "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?w=800",
    className: "",
  },
];

const FeaturedWork = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#37317F]/10 bg-[#37317F]/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#37317F]">
              <span className="h-2 w-2 rounded-full bg-[#F36B21]" />
              Our Printing Showcase
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Printing That
              <span className="block text-[#37317F]">
                Makes an Impression.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
              Explore the different printing solutions available
              at RL Printers, from business essentials to
              large-format promotional prints.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#37317F] transition hover:text-[#F36B21]"
          >
            View All Services
            <FiArrowRight size={18} />
          </Link>

        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">

          {featuredItems.map((item) => (
            <Link
              to="/services"
              key={item.title}
              className={`group relative min-h-[250px] overflow-hidden rounded-2xl bg-gray-200 ${item.className}`}
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition duration-300 group-hover:from-[#17172F]/90" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">

                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
                    {item.category}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#37317F] transition duration-300 group-hover:bg-[#F36B21] group-hover:text-white">
                  <FiArrowUpRight size={20} />
                </div>

              </div>
            </Link>
          ))}

        </div>

        {/* Bottom Statement */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#F7F7FA] p-6 text-center sm:flex-row sm:text-left sm:p-8">

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Have a printing project in mind?
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Tell us what you need and let us help you get started.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#37317F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#F36B21]"
          >
            Get In Touch
            <FiArrowRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;
