
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FiEye,
  FiEyeOff,
  FiPrinter,
  FiMail,
  FiArrowLeft,
} from "react-icons/fi";

import api from "../../api/axios";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // OTP verification state
  const [verificationStep, setVerificationStep] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resending, setResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  // Resend countdown
  useEffect(() => {
    if (!verificationStep || resendTimer <= 0) return;

    const timer = window.setTimeout(() => {
      setResendTimer((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [verificationStep, resendTimer]);

  // Registration
  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setLoading(true);

      const { confirmPassword, ...registrationData } = data;

      const email = registrationData.email.toLowerCase().trim();

      await api.post("/auth/register", {
        ...registrationData,
        email,
      });

      setRegisteredEmail(email);
      setVerificationStep(true);
      setResendTimer(60);
      setOtp("");

      toast.success("Verification OTP sent to your email.");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/verify-registration-otp",
        {
          email: registeredEmail,
          otp,
        }
      );

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid verification response.");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Email verified! Welcome to RL Printers.");

      if (user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (user.role === "user") {
        navigate("/", { replace: true });
      } else {
        toast.error("Unknown user role");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (resendTimer > 0 || resending) return;

    try {
      setResending(true);

      const response = await api.post(
        "/auth/resend-registration-otp",
        {
          email: registeredEmail,
        }
      );

      setResendTimer(response.data.resendAfter || 60);
      setOtp("");

      toast.success("A new OTP has been sent to your email.");
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Unable to resend OTP. Please try again.";

      toast.error(message);
    } finally {
      setResending(false);
    }
  };

  const handleOtpChange = (value: string) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Branding */}
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 rounded-xl bg-[#37317F] p-4 text-white">
            {verificationStep ? (
              <FiMail size={30} />
            ) : (
              <FiPrinter size={30} />
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            RL Printers
          </h1>

          <p className="mt-2 text-center text-gray-500">
            {verificationStep
              ? "Verify your email address to activate your account."
              : "Create your account to get started."}
          </p>
        </div>

        {/* Registration Form */}
        {!verificationStep ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                {...register("name")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-[#37317F]"
              />

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                {...register("email")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-[#37317F]"
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  {...register("password")}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-[#37317F]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-[#37317F]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#37317F] py-3 font-semibold text-white transition hover:bg-[#29245F] disabled:opacity-50"
            >
              {loading ? "Sending OTP..." : "Create Account"}
            </button>
          </form>
        ) : (
          /* OTP Verification Form */
          <form
            onSubmit={handleVerifyOTP}
            className="space-y-6"
          >
            <div className="rounded-xl bg-indigo-50 p-4 text-center">
              <FiMail
                size={25}
                className="mx-auto mb-2 text-[#37317F]"
              />

              <p className="text-sm text-gray-600">
                We've sent a verification code to
              </p>

              <p className="mt-1 break-all font-semibold text-gray-900">
                {registeredEmail}
              </p>
            </div>

            <div>
              <label
                htmlFor="registrationOtp"
                className="mb-3 block text-center text-sm font-semibold text-gray-700"
              >
                Enter your 6-digit verification code
              </label>

              <input
                id="registrationOtp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => handleOtpChange(e.target.value)}
                placeholder="000000"
                className="w-full rounded-xl border border-gray-300 px-4 py-4 text-center text-3xl font-bold tracking-[0.5em] text-[#37317F] outline-none focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/20"
              />

              <p className="mt-2 text-center text-xs text-gray-500">
                The verification code expires in 5 minutes.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full rounded-lg bg-[#37317F] py-3 font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Didn't receive the code?
              </p>

              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resendTimer > 0 || resending}
                className="mt-2 text-sm font-semibold text-[#37317F] hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline"
              >
                {resending
                  ? "Sending..."
                  : resendTimer > 0
                    ? `Resend OTP in ${resendTimer}s`
                    : "Resend OTP"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setVerificationStep(false);
                setOtp("");
              }}
              className="flex w-full items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#37317F]"
            >
              <FiArrowLeft />
              Back to registration
            </button>
          </form>
        )}

        {/* Login Link */}
        {!verificationStep && (
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#37317F] hover:underline"
            >
              Sign In
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
