
import { Link } from "react-router-dom";
import {
    FiArrowRight,
    FiCheckCircle,
    FiPrinter,
} from "react-icons/fi";

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-white">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#37317F]/5 blur-3xl" />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

                {/* Left Content */}
                <div className="relative z-10">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#37317F]/10 bg-[#37317F]/5 px-4 py-2">
                        <FiPrinter className="text-[#F36B21]" size={16} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#37317F]">
                            Professional Printing Solutions
                        </span>
                    </div>

                    <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Ideas Deserve
                        <span className="block text-[#37317F]">
                            Exceptional
                        </span>
                        <span className="relative inline-block">
                            Printing.
                            <span className="absolute -bottom-1 left-0 h-1 w-3/4 rounded-full bg-[#F36B21]" />
                        </span>
                    </h1>

                    <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
                        From everyday business essentials to eye-catching
                        large-format prints, we bring your ideas to life
                        with quality, precision and professional printing
                        solutions.
                    </p>

                    {/* Features */}
                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                        {[
                            "Quality Printing",
                            "Custom Solutions",
                            "Professional Results",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-2 text-sm font-medium text-gray-700"
                            >
                                <FiCheckCircle
                                    className="shrink-0 text-[#F36B21]"
                                    size={17}
                                />
                                {item}
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                        <Link
                            to="/contact"
                            className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#37317F] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#37317F]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#F36B21] hover:shadow-[#F36B21]/20"
                        >
                            Request a Quote
                            <FiArrowRight
                                className="transition-transform group-hover:translate-x-1"
                                size={18}
                            />
                        </Link>

                        <Link
                            to="/services"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-7 py-4 text-sm font-semibold text-gray-800 transition duration-300 hover:border-[#37317F] hover:bg-[#37317F]/5 hover:text-[#37317F]"
                        >
                            Explore Services
                        </Link>

                    </div>

                    <p className="mt-5 text-xs text-gray-400">
                        Printing solutions for businesses, brands and individuals.
                    </p>
                </div>

                {/* Right Visual */}
                <div className="relative mx-auto w-full max-w-xl">

                    {/* Background Shape */}
                    <div className="absolute inset-5 rotate-3 rounded-[2rem] bg-[#37317F]/10" />

                    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#37317F] via-[#30296F] to-[#17172F] p-6 shadow-2xl sm:p-9">

                        {/* Orange Accent */}
                        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F36B21]/30 blur-3xl" />

                        <div className="relative">

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                                        RL Printers
                                    </p>
                                    <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                                        Print Beyond
                                        <br />
                                        Expectations.
                                    </h2>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                                    <FiPrinter size={25} />
                                </div>
                            </div>

                            {/* Printing Showcase Cards */}
                            <div className="mt-9 grid grid-cols-2 gap-4">

                                {/* Poster */}
                                <div className="flex min-h-48 flex-col justify-between rounded-xl bg-[#F36B21] p-4 shadow-lg transition duration-300 hover:-translate-y-1">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                                        Large Format
                                    </span>

                                    <div>
                                        <p className="text-2xl font-black leading-tight text-white sm:text-3xl">
                                            MAKE
                                            <br />
                                            IT
                                            <br />
                                            BOLD.
                                        </p>
                                        <div className="mt-3 h-1 w-12 rounded-full bg-white" />
                                        <p className="mt-2 text-[10px] font-semibold text-white/80">
                                            POSTER PRINTING
                                        </p>
                                    </div>
                                </div>

                                {/* Business Card */}
                                <div className="flex min-h-48 flex-col justify-between rounded-xl bg-white p-4 shadow-lg transition duration-300 hover:-translate-y-1">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#37317F]/60">
                                        Business Essentials
                                    </span>

                                    <div>
                                        <p className="text-lg font-black leading-tight tracking-tight text-[#37317F] sm:text-2xl">
                                            YOUR
                                            <br />
                                            BRAND.
                                            <br />
                                            YOUR
                                            <br />
                                            IDENTITY.
                                        </p>
                                        <div className="mt-3 h-1 w-12 rounded-full bg-[#F36B21]" />
                                        <p className="mt-2 text-[10px] font-semibold text-gray-500">
                                            BUSINESS CARDS
                                        </p>
                                    </div>
                                </div>

                                {/* Banner */}
                                <div className="col-span-2 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                                            Make Your Message Visible
                                        </p>
                                        <p className="mt-1 text-lg font-bold text-white">
                                            Banners • Flex • Pamphlets
                                        </p>
                                    </div>

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F36B21] text-white">
                                        <FiArrowRight size={21} />
                                    </div>
                                </div>

                            </div>

                            <p className="mt-5 text-center text-xs tracking-widest text-white/50">
                                QUALITY • PRECISION • PROFESSIONALISM
                            </p>

                        </div>
                    </div>

                    {/* Floating Accent */}
                    <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-gray-100 bg-white px-5 py-3 shadow-xl sm:block">
                        <p className="text-xs font-semibold text-gray-500">
                            Your Ideas, Our Prints
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#37317F]">
                            Made to Make an Impression.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
