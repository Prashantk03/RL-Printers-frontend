
import { useRef, useState } from "react";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiArrowRight,
  FiSend,
  FiUploadCloud,
  FiFile,
  FiX,
  FiMaximize2,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { createEnquiry } from "../../api/enquiries.api";

type MeasurementUnit = "inch" | "cm" | "ft" | "m";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

const SIZE_OPTIONS = [
  { label: "A0", dimensions: "33.11 × 46.81", unit: "inch" },
  { label: "A1", dimensions: "23.39 × 33.11", unit: "inch" },
  { label: "A2", dimensions: "16.54 × 23.39", unit: "inch" },
  { label: "A3", dimensions: "11.69 × 16.54", unit: "inch" },
  { label: "A4", dimensions: "8.27 × 11.69", unit: "inch" },
];

const Contact = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [selectedSize, setSelectedSize] = useState("");
  const [customWidth, setCustomWidth] = useState("");
  const [customHeight, setCustomHeight] = useState("");
  const [measurementUnit, setMeasurementUnit] =
    useState<MeasurementUnit>("inch");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      toast.error("Only PDF, JPG, JPEG, PNG and WEBP files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("File size must not exceed 10 MB.");
      e.target.value = "";
      return;
    }

    setAttachment(file);
  };

  const removeAttachment = () => {
    setAttachment(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setSelectedSize("");
    setCustomWidth("");
    setCustomHeight("");
    setMeasurementUnit("inch");
    setAttachment(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedSize === "Custom") {
      const width = Number(customWidth);
      const height = Number(customHeight);

      if (
        !customWidth ||
        !customHeight ||
        !Number.isFinite(width) ||
        !Number.isFinite(height) ||
        width <= 0 ||
        height <= 0
      ) {
        toast.error("Please enter valid custom width and height.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const isCustomSize = selectedSize === "Custom";

      const response = await createEnquiry({
        customerName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.subject.trim() || "General Enquiry",
        description: formData.message.trim(),

        selectedSize: selectedSize || undefined,

        width: isCustomSize ? Number(customWidth) : undefined,
        height: isCustomSize ? Number(customHeight) : undefined,
        measurementUnit: isCustomSize
          ? measurementUnit
          : undefined,

        attachment,
      });

      if (response.success) {
        toast.success("Your enquiry has been submitted successfully!");
        resetForm();
      } else {
        toast.error(response.message || "Unable to submit your enquiry.");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#17172F] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Contact Us
          </span>

          <h1 className="mt-5 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Let's Start a
            <span className="block text-orange-400">
              Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Have a printing requirement or need help choosing
            the right solution? We'd be happy to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F36B21]">
              Get in Touch
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#17172F] sm:text-4xl">
              We'd Love to Hear From You.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you're planning a business promotion,
              need printed materials or have a bulk requirement,
              send us your enquiry.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                  <FiMapPin size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#17172F]">
                    Our Location
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Reti Chowk Rd & Nakhas Rd, Qazipur Khurd, Gorakhpur, Uttar Pradesh 273001, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                  <FiPhone size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#17172F]">
                    Phone Number
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    +91-8810744035
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                  <FiMail size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#17172F]">
                    Email Address
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    rlprintersgkp@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                  <FiClock size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#17172F]">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    10:00 am - 08:00 pm
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-3xl border border-gray-100 bg-[#F8F8FB] p-7 shadow-sm sm:p-10 lg:col-span-3">
            <h2 className="text-2xl font-bold text-[#17172F]">
              Send Us an Enquiry
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Fill in the details below and tell us about your
              printing requirements.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#17172F]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#17172F]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                  />
                </div>
              </div>

              {/* Phone and Subject */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#17172F]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#17172F]">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                  />
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#17172F]">
                  <FiMaximize2 className="text-[#37317F]" />
                  Select Printing Size
                  <span className="font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <select
                  value={selectedSize}
                  onChange={(e) => {
                    setSelectedSize(e.target.value);
                    setCustomWidth("");
                    setCustomHeight("");
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                >
                  <option value="">Select a size</option>
                  {SIZE_OPTIONS.map((size) => (
                    <option key={size.label} value={size.label}>
                      {size.label} ({size.dimensions} inches)
                    </option>
                  ))}
                  <option value="Custom">Custom Size</option>
                </select>
              </div>

              {/* Custom Dimensions */}
              {selectedSize === "Custom" && (
                <div className="rounded-2xl border border-[#37317F]/15 bg-white p-5">
                  <h3 className="mb-4 text-sm font-bold text-[#17172F]">
                    Custom Dimensions
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Width
                      </label>
                      <input
                        type="number"
                        min="0.01"
                        step="any"
                        value={customWidth}
                        onChange={(e) => setCustomWidth(e.target.value)}
                        placeholder="Width"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#37317F]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Height
                      </label>
                      <input
                        type="number"
                        min="0.01"
                        step="any"
                        value={customHeight}
                        onChange={(e) => setCustomHeight(e.target.value)}
                        placeholder="Height"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#37317F]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Unit
                      </label>
                      <select
                        value={measurementUnit}
                        onChange={(e) =>
                          setMeasurementUnit(
                            e.target.value as MeasurementUnit
                          )
                        }
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 outline-none focus:border-[#37317F]"
                      >
                        <option value="inch">Inches</option>
                        <option value="cm">Centimetres</option>
                        <option value="ft">Feet</option>
                        <option value="m">Metres</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* File Attachment */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#17172F]">
                  <FiUploadCloud className="text-[#37317F]" />
                  Attach Design / Reference File
                  <span className="font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-5 transition hover:border-[#37317F]">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={handleFileChange}
                    className="hidden"
                    id="enquiry-attachment"
                  />

                  {!attachment ? (
                    <label
                      htmlFor="enquiry-attachment"
                      className="flex cursor-pointer flex-col items-center text-center"
                    >
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                        <FiUploadCloud size={25} />
                      </div>

                      <span className="font-semibold text-[#37317F]">
                        Click to upload a file
                      </span>

                      <span className="mt-2 text-xs text-gray-500">
                        PDF, JPG, JPEG, PNG or WEBP · Maximum 10 MB
                      </span>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#37317F]/10 text-[#37317F]">
                          <FiFile size={22} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#17172F]">
                            {attachment.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(attachment.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={removeAttachment}
                        aria-label="Remove attachment"
                        className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <FiX size={20} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#17172F]">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your printing requirements..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#37317F] px-7 py-4 font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Submitting..." : "Send Enquiry"}
                <FiSend size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mb-8 bg-[#37317F] px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Have a Large Printing Requirement?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
            Tell us about your project and let's discuss
            the right printing solution.
          </p>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#F36B21] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            Back to Top
            <FiArrowRight size={19} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
