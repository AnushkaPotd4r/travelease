import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail, X } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import TravelImage from "../components/TravelImage";
import { useAuth } from "../context/AuthContext";
import { AUTH_BG_FALLBACK, AUTH_BG_IMAGE } from "../data/travelData";
import { isValidEmail } from "../utils/storage";

export default function LoginPage() {
  const { login, resetPassword, getRememberedEmail, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(() => getRememberedEmail());
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()));
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState(
    location.state?.message || ""
  );

  // Forgot Password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetNewPass, setResetNewPass] = useState("");
  const [resetFeedback, setResetFeedback] = useState({ type: "", text: "" });
  const forgotDialogRef = useRef(null);
  const forgotTitleId = useId();

  const redirectTarget = location.state?.from || "/";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  useEffect(() => {
    const dialog = forgotDialogRef.current;
    if (!dialog) return;
    if (forgotOpen && !dialog.open) {
      dialog.showModal();
    } else if (!forgotOpen && dialog.open) {
      dialog.close();
    }
  }, [forgotOpen]);

  useEffect(() => {
    const dialog = forgotDialogRef.current;
    if (!dialog) return;
    const onClose = () => setForgotOpen(false);
    const onBackdropClick = (e) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onBackdropClick);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onBackdropClick);
    };
  }, []);

  const validateField = (field, value) => {
    if (field === "email") {
      if (!value.trim()) return "Email address is required.";
      if (!isValidEmail(value)) return "Please enter a valid email address.";
    }
    if (field === "password") {
      if (!value) return "Password is required.";
      if (value.length < 6) return "Password must be at least 6 characters.";
    }
    return "";
  };

  const handleBlur = (field) => {
    const val = field === "email" ? email : password;
    const msg = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");

    const emailErr = validateField("email", email);
    const passErr = validateField("password", password);
    if (emailErr || passErr) {
      setErrors({ email: emailErr, password: passErr });
      return;
    }

    const result = login({ email, password, rememberMe });
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    navigate(redirectTarget, { replace: true });
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setResetFeedback({ type: "", text: "" });

    if (!isValidEmail(resetEmail)) {
      setResetFeedback({ type: "error", text: "Enter a valid registered email address." });
      return;
    }
    if (resetNewPass.length < 6) {
      setResetFeedback({
        type: "error",
        text: "New password must be at least 6 characters.",
      });
      return;
    }

    const res = resetPassword({ email: resetEmail, newPassword: resetNewPass });
    if (!res.ok) {
      setResetFeedback({ type: "error", text: res.error });
      return;
    }

    setEmail(resetEmail.trim().toLowerCase());
    setResetNewPass("");
    setResetFeedback({
      type: "success",
      text: "Password updated! You can now log in with your new password.",
    });
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      {/* Background travel photography */}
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

      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-7 shadow-2xl sm:p-9">
        <div className="text-center">
          <Link to="/" className="inline-flex justify-center">
            <BrandLogo />
          </Link>
          <h1 className="mt-5 text-2xl font-extrabold text-navy-900">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Log in to manage your trips and book your next journey.
          </p>
        </div>

        {infoMessage && (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-sm text-navy-900"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
            <span>{infoMessage}</span>
          </div>
        )}

        {serverError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="login-email"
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
                id="login-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                }}
                onBlur={() => handleBlur("email")}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-err" : undefined}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
            </div>
            {errors.email && (
              <p id="login-email-err" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="current-password"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Password <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="current-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                minLength={6}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
                }}
                onBlur={() => handleBlur("password")}
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "login-pass-err" : undefined}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <p id="login-pass-err" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 text-sm">
            <label className="inline-flex cursor-pointer items-center gap-2 text-slate-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-sky-600"
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => {
                setResetEmail(email);
                setResetFeedback({ type: "", text: "" });
                setForgotOpen(true);
              }}
              className="font-semibold text-sky-600 transition hover:text-navy-900 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="min-h-12 w-full rounded-xl bg-orange-500 px-5 py-3 text-base font-bold text-white shadow-sm transition hover:bg-orange-600"
          >
            Log In to TravelEase
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            state={{ from: redirectTarget }}
            className="font-bold text-sky-600 transition hover:text-navy-900 hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>

      {/* Native <dialog> for Forgot Password */}
      <dialog
        ref={forgotDialogRef}
        {...{ closedby: "any" }}
        aria-labelledby={forgotTitleId}
        className="te-dialog rounded-2xl shadow-2xl"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id={forgotTitleId} className="text-lg font-bold text-navy-900">
                Reset Your Password
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Enter your registered TravelEase email and choose a new password.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              aria-label="Close password reset dialog"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {resetFeedback.text && (
            <div
              role={resetFeedback.type === "error" ? "alert" : "status"}
              className={`mt-4 flex items-start gap-2 rounded-xl p-3 text-sm ${
                resetFeedback.type === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              {resetFeedback.type === "error" ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{resetFeedback.text}</span>
            </div>
          )}

          <form onSubmit={handleForgotSubmit} noValidate className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="reset-email"
                className="mb-1 block text-sm font-semibold text-navy-900"
              >
                Registered Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reset-new-password"
                className="mb-1 block text-sm font-semibold text-navy-900"
              >
                New Password
              </label>
              <input
                id="reset-new-password"
                type="password"
                required
                minLength={6}
                value={resetNewPass}
                onChange={(e) => setResetNewPass(e.target.value)}
                placeholder="Minimum 6 characters"
                className="min-h-11 w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="submit"
                className="rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
