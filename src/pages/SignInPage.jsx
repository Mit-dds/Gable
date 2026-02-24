import { useState } from "react";
import { Link } from "react-router-dom";
import homeIcon from "../assets/images/home_logo.png";

function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: handle sign-in logic
    console.log("Sign in:", { email, password });
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa] flex items-center justify-center px-4 py-12">
      {/* Card */}
      <div className="w-full max-w-[480px] bg-white rounded-[32px] border border-[#e5e9f0] shadow-sm px-10 py-12">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <img src={homeIcon} alt="Gable" className="h-6" />
          <span className="font-figtree text-[24px] font-extrabold text-[#0F1114] tracking-wide">
            Gable
          </span>
        </div>

        {/* Title */}
        <h1 className="font-figtree text-[28px] font-bold text-[#0F1114] text-center mb-8">
          Sign in
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="EMAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full font-figtree text-[13px] tracking-wider text-[#8b8f96] placeholder:text-[#b0b4bb]
                       border border-[#e5e9f0] rounded-full px-6 py-4 outline-none
                       focus:border-[#004CE5] transition-colors duration-200"
          />
          <input
            type="password"
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full font-figtree text-[13px] tracking-wider text-[#8b8f96] placeholder:text-[#b0b4bb]
                       border border-[#e5e9f0] rounded-full px-6 py-4 outline-none
                       focus:border-[#004CE5] transition-colors duration-200"
          />

          {/* Forgot password */}
          <div className="flex justify-end">
            <a
              href="#"
              className="font-figtree text-[13px] font-semibold text-[#004CE5] hover:underline"
            >
              Forgot your password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full font-figtree text-[14px] font-bold tracking-wider text-white
                       bg-[#004CE5] rounded-full py-4 hover:bg-[#003bbd]
                       transition-colors duration-200 cursor-pointer"
          >
            SIGN IN
          </button>
        </form>

        {/* Social Buttons */}
        <div className="flex flex-col gap-3 mt-5">
          <button
            className="w-full flex items-center justify-center gap-3 font-figtree text-[13px] font-bold
                       tracking-wider text-[#0F1114] border border-[#e5e9f0] rounded-full py-4
                       hover:bg-[#f7f8fa] transition-colors duration-200 cursor-pointer"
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
            CONTINUE WITH GOOGLE
          </button>

          <button
            className="w-full flex items-center justify-center gap-3 font-figtree text-[13px] font-bold
                       tracking-wider text-[#0F1114] border border-[#e5e9f0] rounded-full py-4
                       hover:bg-[#f7f8fa] transition-colors duration-200 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="24" fill="#1877F2" />
              <path
                fill="#fff"
                d="M33.12 30.94l1.05-6.84h-6.56v-4.44c0-1.87.92-3.7 3.86-3.7H34.5v-5.82s-2.64-.45-5.17-.45c-5.28 0-8.73 3.2-8.73 9v5.21h-5.87v6.84h5.87V48h7.22V30.94h5.3z"
              />
            </svg>
            CONTINUE WITH FACEBOOK
          </button>
        </div>

        {/* Sign up link */}
        <p className="font-figtree text-[13px] text-[#8b8f96] text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#004CE5] hover:underline"
          >
            Sign up
          </Link>
        </p>

        {/* Legal text */}
        <div className="mt-8 pt-6 border-t border-[#e5e9f0]">
          <p className="font-figtree text-[11px] text-[#8b8f96] text-center leading-relaxed">
            By clicking "<strong className="text-[#0F1114]">Sign in</strong>" or
            continuing with a sign-on partner, you agree to
            <br />
            Gable's{" "}
            <a href="#" className="text-[#004CE5] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#004CE5] hover:underline">
              Privacy Policy
            </a>
            .
          </p>
          <p className="font-figtree text-[11px] text-[#8b8f96] text-center leading-relaxed mt-3">
            This site is protected by reCAPTCHA and the Google Privacy Policy
            and
            <br />
            Terms of Service apply.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
