"use client"
import { use, useState } from "react";


/**
 * Login page for an API collection marketplace.
 * Self-contained: no Tailwind or UI library needed, only React.
 * Replace the `handleSubmit` stub with your real auth call.
 */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=IBM+Plex+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

.am-root {
  --paper: #eef2f6;
  --card: #ffffff;
  --ink: #14213d;
  --muted: #5b6b82;
  --line: #d3dbe6;
  --accent: #2f5bff;
  --accent-ink: #ffffff;
  --signal: #ffb020;
  --danger: #c4311f;
  --term-bg: #14213d;
  --term-text: #dbe4f3;
  --term-dim: #8fa0bc;
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  background: var(--paper);
  color: var(--ink);
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
  box-sizing: border-box;
}
.am-root *, .am-root *::before, .am-root *::after { box-sizing: inherit; }

/* ---------- left: the product, shown as a live request ---------- */
.am-showcase {
  padding: 56px clamp(24px, 5vw, 72px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  background: var(--term-bg);
  color: var(--term-text);
}
.am-brand { display: flex; align-items: center; gap: 10px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 22px; color: #fff; }
.am-logo { width: 28px; height: 28px; border-radius: 8px; background: var(--accent); display: grid; place-items: center; }
.am-headline { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: clamp(32px, 4vw, 52px); line-height: 1.08; letter-spacing: -0.02em; color: #fff; margin: 0 0 16px; max-width: 14ch; }
.am-sub { color: var(--term-dim); font-size: 17px; line-height: 1.55; max-width: 44ch; margin: 0; }

.am-term { border: 1px solid #2a3b5e; border-radius: 12px; background: #0f1a30; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 13px; line-height: 1.7; overflow-x: auto; }
.am-term-bar { display: flex; justify-content: space-between; padding: 10px 16px; border-bottom: 1px solid #2a3b5e; color: var(--term-dim); }
.am-status { color: #4ade80; }
.am-term pre { margin: 0; padding: 16px; white-space: pre; }
.am-k { color: #8fb0ff; }
.am-s { color: #ffd37a; }
.am-d { color: var(--term-dim); }

.am-stats { display: flex; gap: 32px; flex-wrap: wrap; color: var(--term-dim); font-size: 14px; }
.am-stats strong { display: block; color: #fff; font-family: 'Bricolage Grotesque', sans-serif; font-size: 22px; font-weight: 700; }

/* ---------- right: form ---------- */
.am-formside { display: grid; place-items: center; padding: 40px 24px; }
.am-card { width: 100%; max-width: 400px; }
.am-card h2 { font-family: 'Bricolage Grotesque', sans-serif; font-size: 30px; letter-spacing: -0.01em; margin: 0 0 6px; }
.am-card > p { margin: 0 0 28px; color: var(--muted); }
.am-card > p a { color: var(--accent); font-weight: 500; text-decoration: none; }
.am-card > p a:hover { text-decoration: underline; }

.am-oauth { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
.am-btn-ghost { display: flex; align-items: center; justify-content: center; gap: 8px; height: 44px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); font: 500 14px 'IBM Plex Sans', sans-serif; cursor: pointer; }
.am-btn-ghost:hover { border-color: var(--ink); }

.am-or { display: flex; align-items: center; gap: 12px; color: var(--muted); font-size: 13px; margin-bottom: 20px; }
.am-or::before, .am-or::after { content: ""; flex: 1; height: 1px; background: var(--line); }

.am-field { margin-bottom: 16px; }
.am-field label { display: block; font-size: 14px; font-weight: 500; margin-bottom: 6px; }
.am-input-wrap { position: relative; }
.am-input { width: 100%; height: 46px; padding: 0 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); font: 400 15px 'IBM Plex Sans', sans-serif; }
.am-input::placeholder { color: #9aa8bd; }
.am-input[aria-invalid="true"] { border-color: var(--danger); }
.am-toggle { position: absolute; right: 6px; top: 6px; height: 34px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: var(--muted); font: 500 13px 'IBM Plex Sans', sans-serif; cursor: pointer; }
.am-toggle:hover { color: var(--ink); }
.am-err { color: var(--danger); font-size: 13px; margin: 6px 0 0; }

.am-row { display: flex; justify-content: space-between; align-items: center; margin: 4px 0 22px; font-size: 14px; }
.am-check { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.am-check input { width: 16px; height: 16px; accent-color: var(--accent); }
.am-row a { color: var(--accent); text-decoration: none; font-weight: 500; }
.am-row a:hover { text-decoration: underline; }

.am-submit { width: 100%; height: 48px; border: 0; border-radius: 10px; background: var(--accent); color: var(--accent-ink); font: 500 16px 'IBM Plex Sans', sans-serif; cursor: pointer; }
.am-submit:hover:not(:disabled) { background: #1f46e0; }
.am-submit:disabled { opacity: .7; cursor: progress; }

.am-banner { margin-bottom: 16px; padding: 12px 14px; border-radius: 10px; font-size: 14px; background: #fdeceb; color: var(--danger); border: 1px solid #f3c5bf; }
.am-banner.ok { background: #e8f7ee; color: #146c3a; border-color: #b7e3c8; }
.am-fine { margin-top: 24px; font-size: 12px; color: var(--muted); line-height: 1.5; }

.am-root :focus-visible { outline: 3px solid var(--signal); outline-offset: 2px; }

@media (max-width: 860px) {
  .am-root { grid-template-columns: 1fr; }
  .am-showcase { padding: 28px 24px; gap: 24px; }
  .am-headline { max-width: none; }
  .am-stats { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .am-btn-ghost, .am-submit, .am-input { transition: background .15s, border-color .15s; }
}
`;

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24Z" />
    <path fill="#FBBC05" d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.28a12 12 0 0 0 0 10.76l4.01-3.1Z" />
    <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.62l4.01 3.1C6.23 6.88 8.88 4.77 12 4.77Z" />
  </svg>
);

export default function ApiMarketLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: null, msg: "" });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email, like name@company.com.";
    if (!password) e.password = "Enter your password.";
    else if (password.length < 8) e.password = "Passwords have at least 8 characters.";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setStatus({ type: null, msg: "" });
    if (Object.keys(e).length) return;

    setLoading(true);
    try {
      // TODO: replace with your real auth request, e.g.
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password, remember }),
      // });
      // if (!res.ok) throw new Error("Email or password is incorrect.");
      await new Promise((r) => setTimeout(r, 900)); // fake latency
      setStatus({ type: "ok", msg: "Signed in. Redirecting to your dashboard." });
      onLogin?.({ email, remember });
    } catch (err) {
      setStatus({ type: "error", msg: err.message || "Sign in failed. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="am-root">
      <style>{css}</style>

      {/* Left: product showcase */}
      <aside className="am-showcase">
        <div className="am-brand">
          <span className="am-logo" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6 3 12l5 6M16 6l5 6-5 6" />
            </svg>
          </span>
          Endpoint Market
        </div>

        <div>
          <h1 className="am-headline">Find an API. Make your first call in minutes.</h1>
          <p className="am-sub">
            Browse tested API collections, subscribe with one key, and track usage and billing in one place.
          </p>
        </div>

        <div className="am-term" role="img" aria-label="Example API request and response">
          <div className="am-term-bar">
            <span>GET /v1/weather/forecast</span>
            <span className="am-status">200 OK · 84 ms</span>
          </div>
          <pre>
{`curl `}<span className="am-s">api.endpointmarket.dev</span>{`/v1/weather/forecast \\
  -H `}<span className="am-s">"x-api-key: em_live_••••"</span>{`

{
  `}<span className="am-k">"city"</span>{`: `}<span className="am-s">"Lucknow"</span>{`,
  `}<span className="am-k">"temp_c"</span>{`: 31,
  `}<span className="am-k">"conditions"</span>{`: `}<span className="am-s">"Partly cloudy"</span>{`,
  `}<span className="am-k">"quota_left"</span>{`: 9842
}`}
          </pre>
        </div>

        <div className="am-stats">
          <span><strong>2,400+</strong>API collections</span>
          <span><strong>180k</strong>developers</span>
          <span><strong>99.95%</strong>gateway uptime</span>
        </div>
      </aside>

      {/* Right: login form */}
      <main className="am-formside">
        <div className="am-card">
          <h2>Sign in</h2>
          <p>
            New here? <a href="/signup">Create a free account</a>
          </p>

          <div className="am-oauth">
            <button type="button" className="am-btn-ghost" onClick={() => alert("Connect GitHub OAuth here")}>
              <GitHubIcon /> GitHub
            </button>
            <button type="button" className="am-btn-ghost" onClick={() => alert("Connect Google OAuth here")}>
              <GoogleIcon /> Google
            </button>
          </div>

          <div className="am-or">or use your email</div>

          {status.msg && (
            <div className={`am-banner ${status.type === "ok" ? "ok" : ""}`} role="alert">
              {status.msg}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="am-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="am-input"
                autoComplete="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-err" : undefined}
              />
              {errors.email && <p id="email-err" className="am-err">{errors.email}</p>}
            </div>

            <div className="am-field">
              <label htmlFor="password">Password</label>
              <div className="am-input-wrap">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  className="am-input"
                  autoComplete="current-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "pw-err" : undefined}
                  style={{ paddingRight: 64 }}
                />
                <button
                  type="button"
                  className="am-toggle"
                  onClick={() => setShowPw((s) => !s)}
                  aria-pressed={showPw}
                >
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p id="pw-err" className="am-err">{errors.password}</p>}
            </div>

            <div className="am-row">
              <label className="am-check">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Keep me signed in
              </label>
              <a href="/forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="am-submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="am-fine">
            By signing in, you agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.
          </p>
        </div>
      </main>
    </div>
  );
}
