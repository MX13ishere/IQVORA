
import { useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";

type AuthMode = "login" | "signup" | "forgot";

export default function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
    setMessage("");
    setPassword("");
  };

  const handleAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const cleanEmail = email.trim().toLowerCase();

      if (mode === "signup") {
        if (name.trim().length < 2) {
          throw new Error("Please enter your full name.");
        }

        if (password.length < 6) {
          throw new Error("Your password must contain at least 6 characters.");
        }

        const { data, error: signupError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: name.trim() },
          },
        });

        if (signupError) throw signupError;

        setMessage(
          data.session
            ? "Your IQVORA account is ready. Welcome aboard!"
            : "Account created! Check your inbox for an email confirmation if required."
        );
      } else if (mode === "login") {
        const { error: loginError } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

        if (loginError) throw loginError;
      } else {
        const { error: resetError } =
          await supabase.auth.resetPasswordForEmail(cleanEmail);

        if (resetError) throw resetError;

        setMessage(
          "If an account exists with this email, password reset instructions will be sent."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === "login";
  const isSignup = mode === "signup";
  const isForgot = mode === "forgot";

  return (
    <main className="iq-auth-page">
      <div className="iq-auth-glow iq-auth-glow-one" />
      <div className="iq-auth-glow iq-auth-glow-two" />

      <section className="iq-auth-shell">
        <aside className="iq-auth-visual">
          <div className="iq-auth-visual-top">
            <div className="iq-auth-brand">
              <div className="iq-auth-brand-icon">IQ</div>
              <div>
                <strong>IQ<span>VORA</span></strong>
                <small>LEARN · FOCUS · EVOLVE</small>
              </div>
            </div>
            <span className="iq-auth-edition">STUDENT EDITION</span>
          </div>

          <div className="iq-auth-visual-content">
            <span className="iq-auth-kicker">
              <span className="iq-auth-live-dot" />
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h1>
              Make your
              <br />
              <span>potential</span>
              <br />
              limitless.
            </h1>

            <p>
              A smarter space to learn, stay focused,
              track your progress and become better
              every single day.
            </p>

            <div className="iq-auth-orbit">
              <div className="iq-orbit-ring iq-orbit-ring-one" />
              <div className="iq-orbit-ring iq-orbit-ring-two" />
              <div className="iq-orbit-ring iq-orbit-ring-three" />

              <div className="iq-orbit-core">
                <span>IQ</span>
                <small>VORA</small>
              </div>

              <div className="iq-orbit-node iq-node-one">✦</div>
              <div className="iq-orbit-node iq-node-two">◈</div>
              <div className="iq-orbit-node iq-node-three">⌘</div>
            </div>

            <div className="iq-auth-feature-row">
              <div>
                <span>01</span>
                <strong>LEARN</strong>
                <small>Understand deeply</small>
              </div>
              <div>
                <span>02</span>
                <strong>FOCUS</strong>
                <small>Build consistency</small>
              </div>
              <div>
                <span>03</span>
                <strong>EVOLVE</strong>
                <small>Track your growth</small>
              </div>
            </div>
          </div>

          <div className="iq-auth-visual-footer">
            <span>DESIGNED FOR THE NEXT GENERATION.</span>
            <span>IQVORA © 2026</span>
          </div>
        </aside>

        <section className="iq-auth-form-side">
          <div className="iq-auth-mobile-brand">
            <div className="iq-auth-brand-icon">IQ</div>
            <strong>IQ<span>VORA</span></strong>
          </div>

          <div className="iq-auth-form-wrap" key={mode}>
            <div className="iq-auth-form-heading">
              <span className="iq-auth-kicker">
                {isLogin
                  ? "WELCOME BACK"
                  : isSignup
                    ? "CREATE YOUR ACCOUNT"
                    : "ACCOUNT RECOVERY"}
              </span>

              <h2>
                {isLogin
                  ? "Good to see you."
                  : isSignup
                    ? "Start something great."
                    : "Forgot your password?"}
              </h2>

              <p>
                {isLogin
                  ? "Your learning journey is waiting. Sign in to continue."
                  : isSignup
                    ? "Join IQVORA and build your own learning universe."
                    : "No worries. Enter your email and we'll help you get back in."}
              </p>
            </div>

            <form className="iq-auth-form" onSubmit={handleAuth}>
              {isSignup && (
                <label className="iq-auth-field">
                  <span>FULL NAME</span>
                  <div className="iq-auth-input-wrap">
                    <span className="iq-auth-input-icon">◎</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                      minLength={2}
                      autoComplete="name"
                    />
                  </div>
                </label>
              )}

              <label className="iq-auth-field">
                <span>EMAIL ADDRESS</span>
                <div className="iq-auth-input-wrap">
                  <span className="iq-auth-input-icon">✉</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </label>

              {!isForgot && (
                <label className="iq-auth-field">
                  <span>PASSWORD</span>
                  <div className="iq-auth-input-wrap">
                    <span className="iq-auth-input-icon">⌑</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      required
                      minLength={6}
                      autoComplete={
                        isSignup ? "new-password" : "current-password"
                      }
                    />
                    <button
                      type="button"
                      className="iq-auth-password-toggle"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "HIDE" : "SHOW"}
                    </button>
                  </div>
                </label>
              )}

              {isLogin && (
                <div className="iq-auth-forgot-row">
                  <span>SECURE STUDENT ACCESS</span>
                  <button type="button" onClick={() => changeMode("forgot")}>
                    Forgot password?
                  </button>
                </div>
              )}

              {error && (
                <div className="iq-auth-alert iq-auth-alert-error" role="alert">
                  <span>!</span>
                  {error}
                </div>
              )}

              {message && (
                <div className="iq-auth-alert iq-auth-alert-success" role="status">
                  <span>✓</span>
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="iq-auth-submit"
                disabled={loading}
              >
                <span>
                  {loading
                    ? "PLEASE WAIT..."
                    : isLogin
                      ? "SIGN IN TO IQVORA"
                      : isSignup
                        ? "CREATE MY ACCOUNT"
                        : "SEND RESET INSTRUCTIONS"}
                </span>
                {!loading && <span className="iq-auth-submit-arrow">↗</span>}
              </button>
            </form>

            <div className="iq-auth-switch">
              {isLogin ? (
                <>
                  <span>NEW TO IQVORA?</span>
                  <button type="button" onClick={() => changeMode("signup")}>
                    Create an account <span>↗</span>
                  </button>
                </>
              ) : (
                <>
                  <span>
                    {isForgot
                      ? "REMEMBERED YOUR PASSWORD?"
                      : "ALREADY PART OF IQVORA?"}
                  </span>
                  <button type="button" onClick={() => changeMode("login")}>
                    Back to sign in <span>↗</span>
                  </button>
                </>
              )}
            </div>

            <div className="iq-auth-security">
              <span>◈</span>
              YOUR ACCOUNT IS PROTECTED BY SUPABASE AUTHENTICATION
            </div>
          </div>

          <div className="iq-auth-bottom">
            <span>© 2026 IQVORA</span>
            <span>LEARN WITHOUT LIMITS.</span>
          </div>
        </section>
      </section>

      <style>{`
        .iq-auth-page,
        .iq-auth-page * {
          box-sizing: border-box;
        }

        .iq-auth-page {
          width: 100%;
          height: 100vh;
          height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 14px;
          background:
            radial-gradient(ellipse at 12% 10%, rgba(45,91,170,.20), transparent 35%),
            radial-gradient(ellipse at 90% 90%, rgba(116,72,190,.16), transparent 38%),
            #080B12;
          color: #F4F6FC;
          font-family: inherit;
        }

        .iq-auth-glow {
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
          opacity: .18;
        }

        .iq-auth-glow-one {
          background: #397DFF;
          top: -190px;
          left: -100px;
        }

        .iq-auth-glow-two {
          background: #955BFF;
          bottom: -220px;
          right: -100px;
        }

        .iq-auth-shell {
          width: min(1120px, 100%);
          height: min(680px, calc(100svh - 28px));
          min-height: 0;
          display: grid;
          grid-template-columns: 1.04fr .96fr;
          position: relative;
          z-index: 1;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 22px;
          background: rgba(15,19,29,.88);
          box-shadow: 0 25px 80px rgba(0,0,0,.5);
          backdrop-filter: blur(24px);
        }

        .iq-auth-visual {
          min-width: 0;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(20px, 3vh, 34px) clamp(22px, 3vw, 40px);
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 55%, rgba(63,104,206,.22), transparent 55%),
            linear-gradient(145deg, #151D31, #101421 68%, #17132B);
          border-right: 1px solid rgba(255,255,255,.07);
        }

        .iq-auth-visual::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .12;
          background-image:
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .iq-auth-visual-top,
        .iq-auth-visual-footer {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .iq-auth-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .iq-auth-brand-icon {
          width: 39px;
          height: 39px;
          flex: 0 0 auto;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: white;
          font-size: 15px;
          font-weight: 900;
          background: linear-gradient(135deg,#4D9AFF,#8061FF);
          box-shadow: 0 7px 25px rgba(76,128,255,.35);
        }

        .iq-auth-brand strong,
        .iq-auth-mobile-brand strong {
          display: block;
          font-size: 20px;
          letter-spacing: 1.2px;
          font-weight: 850;
        }

        .iq-auth-brand strong span,
        .iq-auth-mobile-brand strong span {
          color: #779AFF;
        }

        .iq-auth-brand small {
          display: block;
          margin-top: 3px;
          color: #77839D;
          font-size: 8px;
          letter-spacing: 1.5px;
        }

        .iq-auth-edition {
          padding: 7px 10px;
          border: 1px solid rgba(143,164,216,.19);
          border-radius: 30px;
          color: #AAB7D5;
          font-size: 8px;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .iq-auth-visual-content {
          position: relative;
          z-index: 1;
          padding-top: 10px;
        }

        .iq-auth-kicker {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #93A8D5;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.7px;
        }

        .iq-auth-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #5CE5B6;
          box-shadow: 0 0 13px #5CE5B6;
        }

        .iq-auth-visual h1 {
          margin: 15px 0 10px;
          font-size: clamp(38px, 4.6vw, 59px);
          line-height: 1.02;
          letter-spacing: -3px;
          font-weight: 850;
        }

        .iq-auth-visual h1 span {
          background: linear-gradient(100deg,#72B5FF,#A28AFF 75%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .iq-auth-visual-content > p {
          max-width: 320px;
          margin: 0;
          color: #9BA7C0;
          font-size: 12px;
          line-height: 1.7;
        }

        .iq-auth-orbit {
          width: 170px;
          height: 170px;
          position: relative;
          display: grid;
          place-items: center;
          margin: 0 auto;
        }

        .iq-orbit-ring {
          position: absolute;
          border: 1px solid rgba(125,157,255,.15);
          border-radius: 50%;
        }

        .iq-orbit-ring-one {
          width: 160px;
          height: 72px;
          transform: rotate(-25deg);
        }

        .iq-orbit-ring-two {
          width: 160px;
          height: 72px;
          transform: rotate(55deg);
        }

        .iq-orbit-ring-three {
          width: 130px;
          height: 130px;
          border-style: dashed;
          animation: iq-orbit-spin 28s linear infinite;
        }

        .iq-orbit-core {
          width: 70px;
          height: 70px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(140,166,255,.45);
          border-radius: 21px;
          background: linear-gradient(145deg,rgba(85,130,255,.27),rgba(133,88,255,.17));
          box-shadow: 0 0 45px rgba(95,123,255,.24);
          transform: rotate(-8deg);
        }

        .iq-orbit-core span {
          font-size: 25px;
          font-weight: 900;
        }

        .iq-orbit-core small {
          color: #9EB5FF;
          font-size: 8px;
          letter-spacing: 3px;
        }

        .iq-orbit-node {
          position: absolute;
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(149,171,255,.24);
          border-radius: 9px;
          background: #202A42;
          color: #A8BDFF;
          font-size: 13px;
        }

        .iq-node-one { top: 16px; left: 22px; }
        .iq-node-two { right: 9px; top: 70px; }
        .iq-node-three { bottom: 8px; left: 34px; }

        .iq-auth-feature-row {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 10px;
          padding-top: 14px;
          border-top: 1px solid rgba(255,255,255,.08);
        }

        .iq-auth-feature-row div {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .iq-auth-feature-row div > span {
          color: #789CFF;
          font-size: 9px;
        }

        .iq-auth-feature-row strong {
          font-size: 10px;
          letter-spacing: 1px;
        }

        .iq-auth-feature-row small {
          color: #79859D;
          font-size: 9px;
        }

        .iq-auth-visual-footer {
          padding-top: 12px;
          border-top: 1px solid rgba(255,255,255,.07);
          color: #68748C;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .iq-auth-form-side {
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(20px, 3vh, 34px) clamp(24px, 4vw, 55px) 20px;
          background:
            radial-gradient(ellipse at 90% 0%,rgba(100,105,200,.08),transparent 40%),
            #10141E;
        }

        .iq-auth-mobile-brand {
          display: none;
          align-items: center;
          gap: 10px;
        }

        .iq-auth-form-wrap {
          width: 100%;
          max-width: 390px;
          margin: auto;
          animation: iq-auth-enter .35s ease both;
        }

        .iq-auth-form-heading {
          margin-bottom: 22px;
        }

        .iq-auth-form-heading .iq-auth-kicker {
          color: #829EFF;
        }

        .iq-auth-form-heading h2 {
          margin: 11px 0 7px;
          font-size: clamp(27px, 2.8vw, 36px);
          line-height: 1.13;
          letter-spacing: -1.5px;
          font-weight: 800;
        }

        .iq-auth-form-heading p {
          margin: 0;
          color: #8993A8;
          font-size: 11px;
          line-height: 1.6;
        }

        .iq-auth-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .iq-auth-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .iq-auth-field > span {
          color: #A8B2C6;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: 1.3px;
        }

        .iq-auth-input-wrap {
          height: 45px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
          border: 1px solid rgba(149,165,199,.15);
          border-radius: 10px;
          background: rgba(255,255,255,.035);
          transition: border-color .2s,background .2s,box-shadow .2s;
        }

        .iq-auth-input-wrap:focus-within {
          border-color: #6F91FF;
          background: rgba(102,128,255,.07);
          box-shadow: 0 0 0 3px rgba(102,128,255,.09);
        }

        .iq-auth-input-icon {
          flex: 0 0 auto;
          color: #8195C4;
          font-size: 16px;
        }

        .iq-auth-input-wrap input {
          width: 100%;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #F4F6FC;
          font: inherit;
          font-size: 12px;
        }

        .iq-auth-input-wrap input::placeholder {
          color: #626E83;
        }

        .iq-auth-password-toggle {
          border: none;
          background: transparent;
          color: #91A6E6;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .iq-auth-forgot-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: -5px;
        }

        .iq-auth-forgot-row > span {
          color: #657188;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .iq-auth-forgot-row button,
        .iq-auth-switch button {
          padding: 0;
          border: none;
          background: transparent;
          color: #91A8FF;
          font: inherit;
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
        }

        .iq-auth-submit {
          width: 100%;
          min-height: 47px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 0 16px;
          margin-top: 2px;
          border: 1px solid rgba(160,181,255,.25);
          border-radius: 10px;
          background: linear-gradient(105deg,#397FEF,#735BEB);
          color: white;
          box-shadow: 0 10px 30px rgba(80,103,240,.22);
          font: inherit;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.2px;
          cursor: pointer;
          transition: transform .2s,box-shadow .2s,filter .2s;
        }

        .iq-auth-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.12);
          box-shadow: 0 14px 35px rgba(80,103,240,.34);
        }

        .iq-auth-submit:disabled {
          opacity: .65;
          cursor: wait;
        }

        .iq-auth-submit-arrow {
          font-size: 19px;
        }

        .iq-auth-alert {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 9px 11px;
          border-radius: 9px;
          font-size: 10px;
          line-height: 1.5;
        }

        .iq-auth-alert > span {
          font-weight: 900;
        }

        .iq-auth-alert-error {
          border: 1px solid rgba(255,100,120,.2);
          background: rgba(255,80,100,.08);
          color: #FF9BAA;
        }

        .iq-auth-alert-success {
          border: 1px solid rgba(80,220,170,.2);
          background: rgba(80,220,170,.08);
          color: #7EE5BF;
        }

        .iq-auth-switch {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 18px;
        }

        .iq-auth-switch > span {
          color: #768198;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .iq-auth-switch button span {
          font-size: 14px;
          margin-left: 3px;
        }

        .iq-auth-security {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          margin-top: 20px;
          color: #657187;
          font-size: 7px;
          letter-spacing: .7px;
          text-align: center;
        }

        .iq-auth-security span {
          color: #6D91FF;
          font-size: 13px;
        }

        .iq-auth-bottom {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: #5D687D;
          font-size: 8px;
          letter-spacing: 1px;
        }

        @keyframes iq-auth-enter {
          from { opacity: 0; transform: translateY(9px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes iq-orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Compact laptop and tablet */
        @media (max-width: 850px) {
          .iq-auth-shell {
            width: min(520px,100%);
            height: calc(100svh - 28px);
            grid-template-columns: 1fr;
          }

          .iq-auth-visual {
            display: none;
          }

          .iq-auth-form-side {
            padding: 18px 30px 16px;
          }

          .iq-auth-mobile-brand {
            display: flex;
          }

          .iq-auth-form-wrap {
            margin: auto;
          }

          .iq-auth-form-heading {
            margin-bottom: 17px;
          }

          .iq-auth-form {
            gap: 13px;
          }

          .iq-auth-security {
            margin-top: 14px;
          }
        }

        /* Phone */
        @media (max-width: 480px) {
          .iq-auth-page {
            padding: 0;
          }

          .iq-auth-shell {
            width: 100%;
            height: 100svh;
            border: none;
            border-radius: 0;
          }

          .iq-auth-form-side {
            padding: 20px 22px 16px;
          }

          .iq-auth-form-heading h2 {
            font-size: 29px;
          }

          .iq-auth-bottom {
            font-size: 7px;
          }
        }

        /* Short screens */
        @media (max-height: 700px) {
          .iq-auth-visual {
            padding-top: 17px;
            padding-bottom: 15px;
          }

          .iq-auth-visual h1 {
            font-size: 39px;
            margin: 10px 0 7px;
          }

          .iq-auth-visual-content > p {
            font-size: 11px;
          }

          .iq-auth-orbit {
            width: 125px;
            height: 125px;
          }

          .iq-orbit-ring-one,
          .iq-orbit-ring-two {
            width: 120px;
            height: 55px;
          }

          .iq-orbit-ring-three {
            width: 105px;
            height: 105px;
          }

          .iq-orbit-core {
            width: 58px;
            height: 58px;
          }

          .iq-auth-form-side {
            padding-top: 15px;
            padding-bottom: 13px;
          }

          .iq-auth-form-heading {
            margin-bottom: 13px;
          }

          .iq-auth-form-heading h2 {
            margin: 8px 0 5px;
            font-size: 28px;
          }

          .iq-auth-form {
            gap: 10px;
          }

          .iq-auth-input-wrap {
            height: 41px;
          }

          .iq-auth-submit {
            min-height: 43px;
          }

          .iq-auth-switch {
            margin-top: 12px;
          }

          .iq-auth-security {
            margin-top: 12px;
          }
        }

        @media (max-width: 850px) and (max-height: 700px) {
          .iq-auth-form-side {
            padding-top: 12px;
            padding-bottom: 10px;
          }

          .iq-auth-mobile-brand .iq-auth-brand-icon {
            width: 32px;
            height: 32px;
          }

          .iq-auth-form-heading {
            margin-bottom: 10px;
          }

          .iq-auth-form-heading h2 {
            font-size: 25px;
          }

          .iq-auth-form {
            gap: 9px;
          }

          .iq-auth-input-wrap {
            height: 39px;
          }

          .iq-auth-submit {
            min-height: 41px;
          }

          .iq-auth-security {
            margin-top: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-auth-page *,
          .iq-auth-page *::before,
          .iq-auth-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
