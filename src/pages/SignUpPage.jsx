import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import homeIcon from "../assets/images/home_logo.png";

/* ─── Step slug → index mapping ─── */
const stepSlugs = ["", "account-type", "details", "plan"];
const slugToIndex = (slug) => {
  const idx = stepSlugs.indexOf(slug || "");
  return idx === -1 ? 0 : idx;
};

/* ─── Account‑type options ─── */
const accountTypes = [
  {
    id: "landlord",
    label: "Landlord",
    desc: "Self-manage or hire a property manager.",
  },
  {
    id: "property_manager",
    label: "Property Manager",
    desc: "Manage multiple owners and properties.",
  },
  {
    id: "teammate",
    label: "Teammate",
    desc: "Join a landlord/PM team and collaborate.",
  },
  {
    id: "tenant",
    label: "Tenant",
    desc: "Pay rent, request repairs, view documents.",
  },
  {
    id: "service_pro",
    label: "Service Pro",
    desc: "Receive work orders and submit invoices.",
  },
];

/* ─── Plan options ─── */
const plans = [
  {
    id: "starter",
    name: "Starter",
    badge: "1-5 properties",
    desc: "Great for getting organized with essentials.",
    tags: ["Core tools", "Rent + maintenance"],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most Popular!",
    badgeColor: "text-[#004CE5]",
    desc: "For growing portfolios and team workflows.",
    tags: ["Team access", "Workflows"],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Advanced",
    desc: "Advanced reporting, approvals, and operations.",
    tags: ["Approvals", "Advanced reports"],
  },
];

function SignUpPage() {
  const { step: stepParam } = useParams();
  const navigate = useNavigate();
  const step = slugToIndex(stepParam);

  /* helpers — navigate to the slug for the target step */
  const next = () => {
    const nextStep = Math.min(step + 1, 3);
    navigate(`/signup${stepSlugs[nextStep] ? "/" + stepSlugs[nextStep] : ""}`);
  };
  const back = () => {
    const prevStep = Math.max(step - 1, 0);
    navigate(`/signup${stepSlugs[prevStep] ? "/" + stepSlugs[prevStep] : ""}`);
  };

  /* ── Step 0 state (Welcome) ── */
  const [email, setEmail] = useState("");

  /* ── Step 1 state (Account type) ── */
  const [selectedType, setSelectedType] = useState("landlord");

  /* ── Step 2 state (Account details) ── */
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  /* ── Step 3 state (Plan + payment) ── */
  const [selectedPlan, setSelectedPlan] = useState("starter");
  const [cardName, setCardName] = useState("");
  const [zip, setZip] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  /* ─── Progress bar (steps 1-3) ─── */
  const ProgressBar = () => (
    <div className="w-full h-[3px] bg-[#e5e9f0] rounded-full mt-4 mb-8">
      <div
        className="h-full bg-[#004CE5] rounded-full transition-all duration-300"
        style={{ width: `${(step / 3) * 100}%` }}
      />
    </div>
  );

  /* ─── Back arrow ─── */
  const BackArrow = () => (
    <button
      onClick={back}
      className="shrink-0 w-10 h-10 rounded-full border border-[#e5e9f0] flex items-center justify-center
                 hover:bg-[#f7f8fa] transition-colors cursor-pointer"
    >
      <svg
        className="w-4 h-4 text-[#0F1114]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>
  );

  /* ─── Eye icon for password toggle ─── */
  const EyeIcon = ({ show, toggle }) => (
    <button
      type="button"
      onClick={toggle}
      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#b0b4bb] hover:text-[#6b7280] cursor-pointer"
    >
      {show ? (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.98 8.223A10.477 10.477 0 001.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
          />
        </svg>
      ) : (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      )}
    </button>
  );

  /* ─── input class helper ─── */
  const inputCls =
    "w-full font-figtree text-[13px] tracking-wider text-[#0F1114] placeholder:text-[#b0b4bb] border border-[#e5e9f0] rounded-full px-6 py-4 outline-none focus:border-[#004CE5] transition-colors duration-200";

  /* ═══════════════════════════════════════════════
     Step 0 — Welcome  (email + social)
     ═══════════════════════════════════════════════ */
  const StepWelcome = () => (
    <div className="w-full max-w-[480px] bg-white rounded-[32px] border border-[#e5e9f0] shadow-sm px-10 py-12">
      {/* Logo */}
      <div className="flex items-center justify-center gap-2 mb-5">
        <img src={homeIcon} alt="Gable" className="h-6" />
        <span className="font-figtree text-[24px] font-extrabold text-[#0F1114] tracking-wide">
          Gable
        </span>
      </div>

      <h1 className="font-figtree text-[28px] font-bold text-[#0F1114] text-center mb-8">
        Welcome to Gable!
      </h1>

      <div className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />

        <button
          onClick={next}
          className="w-full font-figtree text-[14px] font-bold tracking-wider text-white bg-[#004CE5] rounded-full py-4
                     hover:bg-[#003bbd] transition-colors duration-200 cursor-pointer mt-2"
        >
          CONTINUE
        </button>

        {/* Socials */}
        <button
          className="w-full flex items-center justify-center gap-3 font-figtree text-[13px] font-bold tracking-wider
                     text-[#0F1114] border border-[#e5e9f0] rounded-full py-4 hover:bg-[#f7f8fa] transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 48 48">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.1 24.1 0 0 0 0 21.56l7.98-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
          SIGN UP WITH GOOGLE
        </button>

        <button
          className="w-full flex items-center justify-center gap-3 font-figtree text-[13px] font-bold tracking-wider
                     text-[#0F1114] border border-[#e5e9f0] rounded-full py-4 hover:bg-[#f7f8fa] transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="24" fill="#1877F2" />
            <path
              fill="#fff"
              d="M33.12 30.94l1.05-6.84h-6.56v-4.44c0-1.87.92-3.7 3.86-3.7H34.5v-5.82s-2.64-.45-5.17-.45c-5.28 0-8.73 3.2-8.73 9v5.21h-5.87v6.84h5.87V48h7.22V30.94h5.3z"
            />
          </svg>
          SIGN UP WITH FACEBOOK
        </button>

        <p className="font-figtree text-[13px] text-[#8b8f96] text-center mt-2">
          Next, you'll choose your account type
        </p>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════════
     Step 1 — Account type
     ═══════════════════════════════════════════════ */
  const StepAccountType = () => (
    <div className="w-full max-w-[680px] bg-white rounded-[32px] border border-[#e5e9f0] shadow-sm px-10 py-10">
      {/* Header */}
      <div className="flex items-start gap-4">
        <BackArrow />
        <div>
          <h2 className="font-figtree text-[24px] font-bold text-[#0F1114] leading-tight">
            Account type
          </h2>
          <p className="font-figtree text-[14px] text-[#8b8f96]">
            What best describes you?
          </p>
        </div>
      </div>
      <ProgressBar />

      {/* Options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {accountTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`relative text-left rounded-2xl border-2 p-5 transition-all duration-200 cursor-pointer
              ${
                selectedType === type.id
                  ? "border-[#004CE5] bg-white"
                  : "border-[#e5e9f0] hover:border-[#c0c4cc]"
              }
              ${type.id === "service_pro" ? "sm:col-span-1" : ""}
            `}
          >
            {selectedType === type.id && (
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#004CE5] flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}
            <h4 className="font-figtree text-[15px] font-bold text-[#0F1114] mb-1">
              {type.label}
            </h4>
            <p className="font-figtree text-[13px] text-[#8b8f96]">
              {type.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Continue */}
      <div className="flex justify-end mt-8">
        <button
          onClick={next}
          className="font-figtree text-[14px] font-bold tracking-wider text-white bg-[#004CE5] rounded-full px-10 py-3.5
                     hover:bg-[#003bbd] transition-colors duration-200 cursor-pointer"
        >
          CONTINUE
        </button>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════════
     Step 2 — Account details
     ═══════════════════════════════════════════════ */
  const StepAccountDetails = () => (
    <div className="w-full max-w-[540px] bg-white rounded-[32px] border border-[#e5e9f0] shadow-sm px-10 py-10">
      {/* Header */}
      <div className="flex items-start gap-4">
        <BackArrow />
        <div>
          <h2 className="font-figtree text-[24px] font-bold text-[#0F1114] leading-tight">
            Account details
          </h2>
          <p className="font-figtree text-[14px] text-[#8b8f96]">
            Please fill out your account details below.
          </p>
        </div>
      </div>
      <ProgressBar />

      {/* Form */}
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="FIRST NAME"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className={inputCls}
        />
        <input
          type="text"
          placeholder="LAST NAME"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className={inputCls}
        />
        <input
          type="tel"
          placeholder="PHONE NUMBER"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputCls}
        />

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls + " pr-14"}
          />
          <EyeIcon
            show={showPassword}
            toggle={() => setShowPassword(!showPassword)}
          />
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="CONFIRM PASSWORD"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputCls + " pr-14"}
          />
          <EyeIcon
            show={showConfirmPassword}
            toggle={() => setShowConfirmPassword(!showConfirmPassword)}
          />
        </div>

        <button
          onClick={next}
          className="w-full font-figtree text-[14px] font-bold tracking-wider text-white bg-[#004CE5] rounded-full py-4 mt-2
                     hover:bg-[#003bbd] transition-colors duration-200 cursor-pointer"
        >
          CONTINUE
        </button>
      </div>

      {/* Legal */}
      <p className="font-figtree text-[12px] text-[#8b8f96] text-center mt-6">
        By continuing, you agree to Gable's{" "}
        <a href="#" className="text-[#004CE5] hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-[#004CE5] hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );

  /* ═══════════════════════════════════════════════
     Step 3 — Select plan + payment
     ═══════════════════════════════════════════════ */
  const StepSelectPlan = () => (
    <div className="w-full max-w-[780px] bg-white rounded-[32px] border border-[#e5e9f0] shadow-sm px-10 py-10">
      {/* Header */}
      <div className="flex items-start gap-4">
        <BackArrow />
        <div>
          <h2 className="font-figtree text-[24px] font-bold text-[#0F1114] leading-tight">
            Select plan
          </h2>
          <p className="font-figtree text-[14px] text-[#8b8f96]">
            Starter, Growth, or Pro
          </p>
        </div>
      </div>
      <ProgressBar />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left — Plan cards */}
        <div className="flex-1 flex flex-col gap-4">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`text-left rounded-2xl border-2 p-5 transition-all duration-200 cursor-pointer
                ${selectedPlan === plan.id ? "border-[#004CE5]" : "border-[#e5e9f0] hover:border-[#c0c4cc]"}`}
            >
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-figtree text-[16px] font-bold text-[#0F1114]">
                  {plan.name}
                </h4>
                <span
                  className={`font-figtree text-[12px] font-semibold ${plan.badgeColor || "text-[#8b8f96]"}`}
                >
                  {plan.badge}
                </span>
              </div>
              <p className="font-figtree text-[13px] text-[#8b8f96] mb-3">
                {plan.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {plan.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-figtree text-[12px] font-medium text-[#0F1114] border border-[#e5e9f0] rounded-full px-4 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Right — Payment form */}
        <div className="lg:w-[280px] shrink-0">
          <h4 className="font-figtree text-[16px] font-bold text-[#0F1114] mb-1">
            Start your free 14-day trial
          </h4>
          <p className="font-figtree text-[13px] text-[#8b8f96] mb-5">
            Enter credit card info (demo UI only).
          </p>

          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="NAME ON CARD"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              className={inputCls}
            />
            <input
              type="text"
              placeholder="ZIP"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className={inputCls}
            />
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className={inputCls}
            />
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="CVC"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                className={inputCls}
              />
            </div>

            <button
              className="w-full font-figtree text-[14px] font-bold tracking-wider text-white bg-[#004CE5] rounded-full py-4 mt-2
                         hover:bg-[#003bbd] transition-colors duration-200 cursor-pointer"
            >
              START MY FREE TRIAL
            </button>

            <p className="font-figtree text-[11px] text-[#8b8f96] text-center">
              You won't be charged until after the trial ends.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════════
     Render
     ═══════════════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center px-4 py-12">
      {step === 0 && <StepWelcome />}
      {step === 1 && <StepAccountType />}
      {step === 2 && <StepAccountDetails />}
      {step === 3 && <StepSelectPlan />}
    </div>
  );
}

export default SignUpPage;
