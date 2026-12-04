import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import TravelImage from "../components/TravelImage";
import { useAuth } from "../context/AuthContext";
import { AUTH_BG_FALLBACK, AUTH_BG_IMAGE } from "../data/travelData";
import { isValidEmail, isValidMobile } from "../utils/storage";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const validateField = (name, value, currentForm = form) => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 2) return "Please enter your full name.";
        return "";
      case "email":
        if (!value.trim()) return "Email address is required.";
        if (!isValidEmail(value)) return "Please enter a valid email address.";
        return "";
      case "mobile":
        if (!value.trim()) return "Mobile number is required.";
        if (!isValidMobile(value)) return "Enter a valid 10-digit mobile number.";
        return "";
      case "password":
        if (!value) return "Password is required.";
        if (value.length < 6) return "Password must be at least 6 characters.";
        return "";
      case "confirmPassword":
        if (!value) return "Please confirm your password.";
        if (value !== currentForm.password) return "Passwords do not match.";
        return "";
      case "gender":
        if (!value) return "Please select your gender.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (name === "password" && errors.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
    }
  };

  const handleBlur = (name) => {
    const msg = validateField(name, form[name], form);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError("");

    const nextErrors = {
      fullName: validateField("fullName", form.fullName),
      email: validateField("email", form.email),
      mobile: validateField("mobile", form.mobile),
      password: validateField("password", form.password),
      confirmPassword: validateField("confirmPassword", form.confirmPassword),
      gender: validateField("gender", form.gender),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setErrors(nextErrors);
      return;
    }

    const result = register(form);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    setSuccessMsg("Account created successfully! Redirecting to login...");
    setTimeout(() => {
      navigate("/login", {
        replace: true,
        state: {
          message: "Registration successful! Please log in with your email and password.",
        },
      });
    }, 900);
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 overflow-hidden bg-navy-950">
        <TravelImage
          src={AUTH_BG_IMAGE}
          fallbackSrc={AUTH_BG_FALLBACK}
          alt="Coastal sunset destination"
          priority
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-navy-950/60" />
      </div>

      <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-white p-7 shadow-2xl sm:p-9">
        <div className="text-center">
          <Link to="/" className="inline-flex justify-center">
            <BrandLogo />
          </Link>
          <h1 className="mt-4 text-2xl font-extrabold text-navy-900">
            Create Your TravelEase Account
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign up in seconds to explore destinations and manage your bookings.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="reg-fullname"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="reg-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={handleChange}
                onBlur={() => handleBlur("fullName")}
                placeholder="e.g. Anushka Sharma"
                aria-invalid={Boolean(errors.fullName)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
            </div>
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
            )}
          </div>

          {/* Email & Mobile */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-email"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="username"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-mobile"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={13}
                  value={form.mobile}
                  onChange={handleChange}
                  onBlur={() => handleBlur("mobile")}
                  placeholder="9876543210"
                  aria-invalid={Boolean(errors.mobile)}
                  className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
                />
              </div>
              {errors.mobile && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
              )}
            </div>
          </div>

          {/* Gender Radio Group */}
          <fieldset>
            <legend className="mb-1.5 block text-sm font-semibold text-navy-900">
              Gender <span className="text-red-600">*</span>
            </legend>
            <div className="grid grid-cols-3 gap-2.5">
              {["Male", "Female", "Other"].map((option) => (
                <label
                  key={option}
                  className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${
                    form.gender === option
                      ? "border-sky-600 bg-sky-50 text-navy-900 ring-1 ring-sky-600"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={form.gender === option}
                    onChange={handleChange}
                    className="h-4 w-4 accent-sky-600"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {errors.gender && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.gender}</p>
            )}
          </fieldset>

          {/* Password */}
          <div>
            <label
              htmlFor="new-password"
              className="mb-1 block text-sm font-semibold text-navy-900"
            >
              Password <span className="text-red-600">*</span>
            </label>
            <span className="mb-1.5 block text-xs text-slate-500">
              Must be at least 6 characters.
            </span>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="new-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={6}
                value={form.password}
                onChange={handleChange}
                onBlur={() => handleBlur("password")}
                placeholder="Create a password"
                aria-invalid={Boolean(errors.password)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirm-password"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Confirm Password <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="confirm-password"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={6}
                value={form.confirmPassword}
                onChange={handleChange}
                onBlur={() => handleBlur("confirmPassword")}
                placeholder="Re-enter your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-pressed={showConfirm}
                aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                className="absolute right-2.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={Boolean(successMsg)}
            className="mt-2 min-h-12 w-full rounded-xl bg-orange-500 px-5 py-3 text-base font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-bold text-sky-600 transition hover:text-navy-900 hover:underline"
          >
            Log In here
          </Link>
        </p>
      </div>
    </div>
  );
}
