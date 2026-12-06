
import { FiStar, FiMessageSquare } from "react-icons/fi";

const testimonials = [
  {
    name: "Business Customer",
    role: "Sample customer feedback",
    message:
      "The print quality and overall presentation were exactly what we needed for our business.",
  },
  {
    name: "Individual Customer",
    role: "Sample customer feedback",
    message:
      "A smooth experience from discussing the requirement to receiving the final printed materials.",
  },
  {
    name: "Marketing Team",
    role: "Sample customer feedback",
    message:
      "The final prints looked professional and made our promotional material stand out.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
            Customer Feedback
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17172F] sm:text-4xl">
            Printing That Builds
            <span className="text-[#37317F]"> Confidence.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600">
            Great printing is about more than ink and paper.
            It is about delivering work that people can trust.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-100 bg-[#F8F8FB] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex gap-1 text-[#F36B21]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar key={star} size={16} />
                ))}
              </div>

              <FiMessageSquare
                className="mt-7 text-[#37317F]"
                size={27}
              />

              <p className="mt-4 min-h-24 text-base leading-7 text-gray-600">
                "{item.message}"
              </p>

              <div className="mt-7 border-t border-gray-200 pt-5">
                <h3 className="font-bold text-[#17172F]">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Sample content for layout preview — replace with verified customer reviews before publishing.
        </p>

      </div>
    </section>
  );
};

export default Testimonials;
