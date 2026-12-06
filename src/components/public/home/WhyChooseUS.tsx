
import {
  FiAward,
  FiLayers,
  FiUsers,
  FiEdit3,
  FiArrowUpRight,
} from "react-icons/fi";

const features = [
  {
    icon: FiAward,
    number: "01",
    title: "Quality-Focused Printing",
    description:
      "We focus on delivering print results that represent your ideas and brand with care and attention.",
  },
  {
    icon: FiLayers,
    number: "02",
    title: "Multiple Printing Solutions",
    description:
      "From flex and banners to business cards and offset printing, explore solutions for different requirements.",
  },
  {
    icon: FiUsers,
    number: "03",
    title: "For Everyone",
    description:
      "Whether you're an individual, a small business or an established organization, we welcome your printing needs.",
  },
  {
    icon: FiEdit3,
    number: "04",
    title: "Made Around Your Needs",
    description:
      "Tell us what you have in mind. We'll understand your requirements and help you find a suitable printing solution.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#17172F] py-20 sm:py-24">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#37317F]/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#F36B21]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-[#F36B21]" />
              The RL Printers Difference
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              More Than Just
              <span className="block text-[#F36B21]">
                Printing.
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-gray-300 lg:justify-self-end">
            Every print has a purpose. Whether it's promoting
            your business or bringing a personal idea to life,
            we're here to help turn your requirements into print.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#F36B21]/50 hover:bg-white/[0.08]"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#37317F] text-white transition duration-300 group-hover:bg-[#F36B21]">
                    <Icon size={23} />
                  </div>

                  <span className="text-sm font-semibold tracking-widest text-white/30">
                    {feature.number}
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-bold leading-snug text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>

                <div className="mt-7 flex items-center justify-between">

                  <span className="h-1 w-10 rounded-full bg-[#F36B21] transition-all duration-300 group-hover:w-16" />

                  <FiArrowUpRight
                    size={20}
                    className="text-white/30 transition-colors group-hover:text-[#F36B21]"
                  />

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">

          <p className="max-w-xl text-lg font-medium leading-8 text-white sm:text-xl">
            Your vision deserves to be printed with purpose.
          </p>

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-12 rounded-full bg-[#F36B21]" />
            <span className="h-1.5 w-5 rounded-full bg-[#37317F]" />
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
