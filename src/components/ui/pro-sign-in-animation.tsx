import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import "./pro-sign-in-animation.css";

const ringSizes = [300, 372, 452, 542, 644, 758, 884, 1000];

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface ProSignInAnimationProps {
  onSignIn?: (credentials: SignInCredentials) => void | Promise<void>;
  onGoogleSignIn?: () => void | Promise<void>;
  onFacebookSignIn?: () => void | Promise<void>;
  onCreateAccount?: () => void;
  onForgotPassword?: () => void;
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.6h3.3c1.9-1.8 2.9-4.4 2.9-7.5Z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.1v2.7A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.5 13.9a6 6 0 0 1 0-3.8V7.4H3.1a10 10 0 0 0 0 9.2l3.4-2.7Z" />
      <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A9.8 9.8 0 0 0 3.1 7.4l3.4 2.7A5.9 5.9 0 0 1 12 6Z" />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#1877F2" d="M24 12a12 12 0 1 0-13.875 11.86v-8.39H7.078V12h3.047V9.356c0-3.007 1.791-4.669 4.532-4.669 1.312 0 2.685.235 2.685.235v2.953h-1.512c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.47h-2.796v8.39A12.002 12.002 0 0 0 24 12Z" />
    </svg>
  );
}

export const Component = ({
  onSignIn,
  onGoogleSignIn,
  onFacebookSignIn,
  onCreateAccount,
  onForgotPassword,
}: ProSignInAnimationProps = {}) => {
  const portalRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const portal = portalRef.current;
    if (!portal || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let px = 0;
    let py = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = () => {
      px += (targetX - px) * 0.05;
      py += (targetY - py) * 0.05;
      portal.style.setProperty("--tx", `${px * -14}px`);
      portal.style.setProperty("--ty", `${py * -10}px`);
      portal.style.setProperty("--rx", `${px * -6.3}px`);
      portal.style.setProperty("--ry", `${py * -4.5}px`);
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");

    if (!onSignIn) {
      setStatus("Sign-in is ready for your authentication provider to be connected.");
      return;
    }

    setBusy(true);
    try {
      await onSignIn({ email, password });
      setStatus("Sign-in request submitted.");
    } catch {
      setStatus("We couldn't sign you in. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleProvider = async (
    action: (() => void | Promise<void>) | undefined,
    provider: "Google" | "Facebook",
  ) => {
    setStatus("");
    if (!action) {
      setStatus(`${provider} sign-in is not connected yet.`);
      return;
    }
    setBusy(true);
    try {
      await action();
    } catch {
      setStatus(`${provider} sign-in couldn't be completed. Please try again.`);
    } finally {
      setBusy(false);
    }
  };

  const ringStyle = (index: number): CSSProperties & { "--duration": string } => ({
    "--duration": `${38 + index * 12}s`,
    animationDelay: `${-index * 7.3}s`,
  });

  return (
    <div
      ref={portalRef}
      className={`floo-signin ${hovering ? "is-hovering" : ""}`}
    >
      <div className="floo-glow" aria-hidden="true" />
      <svg className="floo-rings" viewBox="0 0 2000 2000" aria-hidden="true">
        <defs>
          <linearGradient
            id="astra-arc-gradient"
            gradientUnits="userSpaceOnUse"
            x1="300"
            y1="300"
            x2="1700"
            y2="1700"
          >
            <stop stopColor="#02eeff" />
            <stop offset=".55" stopColor="#7fa0ff" />
            <stop offset="1" stopColor="#4b64bf" />
          </linearGradient>
        </defs>
        <circle className="floo-wave" cx="1000" cy="1000" r="300" />
        <circle className="floo-wave floo-wave-b" cx="1000" cy="1000" r="300" />
        {ringSizes.map((radius, index) => {
          const length = 9 + (index % 3) * 5;
          return (
            <g key={radius}>
              <circle className="floo-ring-base" cx="1000" cy="1000" r={radius} />
              <circle
                className={`floo-ring-arc ${index % 2 ? "reverse" : ""}`}
                cx="1000"
                cy="1000"
                r={radius}
                pathLength="100"
                strokeDasharray={`${length} ${100 - length}`}
                style={ringStyle(index)}
              />
            </g>
          );
        })}
      </svg>

      <header className="floo-top">
        <a className="floo-wordmark" href="./" aria-label="Astra Consulting home">
          <span className="floo-wordmark-mark">A</span>
          <span>ASTRA<span className="floo-wordmark-dot">.</span></span>
        </a>
        <div className="floo-join">
          New to Astra?
          <button type="button" onClick={() => onCreateAccount ? onCreateAccount() : setStatus("Account creation is not connected yet.")}>
            Create account <ArrowRight size={15} />
          </button>
        </div>
      </header>

      <main className="floo-content">
        <div className="floo-form-shell">
          <div className="floo-mark floo-rise" aria-hidden="true">A</div>
          <div className="floo-kicker floo-rise">ASTRA CONSULTING · CLIENT PORTAL</div>
          <h1 className="floo-rise">Welcome back.</h1>
          <p className="floo-subtitle floo-rise">Your next chapter awaits.</p>

          <form className="floo-form" onSubmit={handleSubmit}>
            <div className="floo-field floo-rise">
              <Mail className="floo-field-icon" size={18} />
              <label className="sr-only" htmlFor="astra-email">Email address</label>
              <input
                id="astra-email"
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="floo-field floo-rise">
              <LockKeyhole className="floo-field-icon" size={18} />
              <label className="sr-only" htmlFor="astra-password">Password</label>
              <input
                id="astra-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="floo-eye"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="floo-forgot-row floo-rise">
              <button type="button" onClick={() => onForgotPassword ? onForgotPassword() : setStatus("Password recovery is not connected yet.")}>Forgot password?</button>
            </div>

            <button
              className="floo-primary floo-rise"
              type="submit"
              disabled={busy}
              onPointerEnter={() => setHovering(true)}
              onPointerLeave={() => setHovering(false)}
            >
              {busy ? "Please wait…" : "Sign in"}
              {!busy && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="floo-divider floo-rise"><span />or<span /></div>

          <button
            className="floo-social floo-rise"
            type="button"
            disabled={busy}
            onClick={() => void handleProvider(onGoogleSignIn, "Google")}
          >
            <GoogleMark /> Continue with Google
          </button>
          <button
            className="floo-social floo-rise"
            type="button"
            disabled={busy}
            onClick={() => void handleProvider(onFacebookSignIn, "Facebook")}
          >
            <FacebookMark /> Continue with Facebook
          </button>

          <p className="floo-status" role="status" aria-live="polite">{status}</p>
          <p className="floo-legal floo-rise">
            Secure access to your Astra client workspace.
          </p>
        </div>
      </main>

      <footer className="floo-foot">
        <span>Thoughtfully engineered for what comes next.</span>
        <span>© {new Date().getFullYear()} Astra Consulting</span>
      </footer>
    </div>
  );
};

export default Component;
