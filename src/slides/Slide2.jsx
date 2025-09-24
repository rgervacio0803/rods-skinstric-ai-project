// src/slides/Slide2.jsx
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

// adjust these import paths to your project structure
import LeftButtonIcon from "../assets/left-button.png";
import RightButtonIcon from "../assets/right-button.png";
import SquareLarge from "../assets/Large-square.png";
import SquareMedium from "../assets/Medium-square.png"
import SquareSmall from "../assets/Small-square.png"

const API_URL =
  "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseOne";

export default function Slide2() {
  const location = useLocation();
  const navigate = useNavigate();

  // ---------- STATE ----------
  // Steps: name -> city -> done
  const [step, setStep] = useState("name");

  // Inputs
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  // Status of submission
  const [status, setStatus] = useState("idle"); // idle | processing | done | error
  const [errorMsg, setErrorMsg] = useState("");

  // Back button animation
  const [hoverBack, setHoverBack] = useState(false);
  const [enterBackBtn, setEnterBackBtn] = useState(false);

  // Proceed button animation (appears after success)
  const [hoverProceed, setHoverProceed] = useState(false);
  const [enterProceedBtn, setEnterProceedBtn] = useState(false);

  // Focus refs
  const nameRef = useRef(null);
  const cityRef = useRef(null);

  // ---------- EFFECTS ----------

  // If arriving with reset flag from Slide1, clear everything
  useEffect(() => {
    if (location.state?.reset) {
      setStep("name");
      setName("");
      setCity("");
      setStatus("idle");
      setErrorMsg("");
      navigate(".", { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  // Back icon fade-up on mount
  useEffect(() => {
    requestAnimationFrame(() => setEnterBackBtn(true));
  }, []);

  // Autofocus caret when step changes
  useEffect(() => {
    if (step === "name" && nameRef.current) {
      nameRef.current.focus();
      const el = nameRef.current;
      el.selectionStart = el.selectionEnd = el.value.length;
    } else if (step === "city" && cityRef.current) {
      cityRef.current.focus();
      const el = cityRef.current;
      el.selectionStart = el.selectionEnd = el.value.length;
    }
  }, [step]);

  // When submission succeeds, fade-up the Proceed icon
  useEffect(() => {
    if (status === "done") {
      setEnterProceedBtn(false);
      requestAnimationFrame(() => setEnterProceedBtn(true));
    }
  }, [status]);

  // ---------- API SUBMIT ----------
  const submitAll = async (finalName, finalCity) => {
    const n = (finalName || "").trim();
    const loc = (finalCity || "").trim();
    if (!n || !loc) return;

    // Store locally
    localStorage.setItem("userName", n);
    localStorage.setItem("userLocation", loc);

    setErrorMsg("");

    // Attempt 1: POST x-www-form-urlencoded (simple CORS)
    try {
      const body = new URLSearchParams();
      body.set("name", n);
      body.set("location", loc);

      const res = await axios.post(API_URL, body, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
      });

      const ok =
        (res.data &&
          (res.data.success === true || res.data.success === "true")) ||
        res.status < 400;

      if (ok) {
        setStatus("done");
        return;
      } else {
        const msg =
          typeof res.data === "string"
            ? res.data
            : res.data?.message || JSON.stringify(res.data);
        throw new Error(msg);
      }
    } catch {
      // try GET as a fallback
    }

    // Attempt 2: GET fallback
    try {
      const res = await axios.get(API_URL, {
        params: { name: n, location: loc },
      });
      const ok =
        (res.data &&
          (res.data.success === true || res.data.success === "true")) ||
        res.status < 400;

      if (ok) {
        setStatus("done");
      } else {
        const msg =
          typeof res.data === "string"
            ? res.data
            : res.data?.message || JSON.stringify(res.data);
        setStatus("error");
        setErrorMsg(msg);
      }
    } catch (err) {
      const resp = err?.response;
      const msg = resp
        ? typeof resp.data === "string"
          ? resp.data
          : resp.data?.message || `HTTP ${resp.status}`
        : err?.message || "Network error";
      setStatus("error");
      setErrorMsg(msg);
    }
  };

  // ---------- HANDLERS ----------
  const handleKeyDown = async (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    if (step === "name") {
      if (name.trim()) {
        setStep("city");
      }
    } else if (step === "city") {
      if (city.trim()) {
        // Immediately show loader & hide inputs
        setStatus("processing");
        // Send name + city
        await submitAll(name, city);
        // Optional: keep "done" step for your post-submit UI
        setStep("done");
      }
    }
  };

  // ---------- SHARED STYLES ----------
  const textareaStyle = {
    position: "absolute",
    top: 448,
    left: 1050,
    width: 420,
    height: 64,
    margin: 0,
    padding: "8px 12px",
    fontFamily: "Roobert TRIAL, Arial, sans-serif",
    fontWeight: 400,
    fontSize: 60,
    lineHeight: "64px",
    letterSpacing: "-0.07em",
    textAlign: "center",
    color: "#1A1B1C",
    resize: "none",
    border: "none",
    outline: "none",
    background: "transparent",
    whiteSpace: "nowrap",
    overflow: "hidden",
    zIndex: 1,
  };

  const displayStyle = {
    position: "absolute",
    top: 448,
    left: 1050,
    width: 420,
    height: 64,
    margin: 0,
    fontFamily: "Roobert TRIAL, Arial, sans-serif",
    fontWeight: 400,
    fontSize: 60,
    lineHeight: "64px",
    letterSpacing: "-0.07em",
    textAlign: "center",
    color: "#1A1B1C",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  };

  // ---------- RENDER ----------
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "900px",
        paddingTop: "64px",
        background: "#FCFCFC",
      }}
    >
      <style>{`
  @keyframes spinClockwise {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes spinCounter {
    from { transform: rotate(360deg); }
    to   { transform: rotate(0deg); }
  }
`}</style>

      {/* BACK (animated icon only) */}
      <Link
        to="/slide1"
        state={{ triggerFade: true }}
        style={{
          position: "absolute",
          top: 1080,
          left: 32,
          width: 120,
          height: 44,
          display: "flex",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          textDecoration: "none",
          zIndex: 2,
        }}
        onMouseEnter={() => setHoverBack(true)}
        onMouseLeave={() => setHoverBack(false)}
        onFocus={() => setHoverBack(true)}
        onBlur={() => setHoverBack(false)}
        aria-label="Back to Slide 1"
      >
        <div
          style={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: enterBackBtn ? 1 : 0,
            transform: enterBackBtn
              ? hoverBack
                ? "translateY(0) scale(1.1)"
                : "translateY(0) scale(1)"
              : "translateY(20px) scale(1)",
            transition: "transform 300ms ease, opacity 600ms ease",
          }}
        >
          <img
            src={LeftButtonIcon}
            alt="Back"
            style={{
              width: 44,
              height: 44,
              objectFit: "contain",
              pointerEvents: "none",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            fontWeight: 600,
            fontSize: 14,
            lineHeight: "16px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#1A1B1C",
            opacity: 0.7,
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        >
          back
        </span>
      </Link>

      {/* DECOR: Large square — visible across all states */}
      <img
  src={SquareLarge}
  alt=""
  style={{
    position: "absolute",
    top: 122,
    left: 890,
    width: 762,
    height: 762,
    opacity: 1.8,          // bump for visibility while testing
    pointerEvents: "none",
    zIndex: 0,             // behind UI
    objectFit: "contain",
    animation: "spinClockwise 100s linear infinite",
    transformOrigin: "center center", // rotate around center    
  }}
/>

<img
  src={SquareMedium}
  alt="Medium Square"
  style={{
    position: "absolute",
    top: 155,
    left: 930,
    width: 682,
    height: 682,
    opacity: 3.0,       // from your spec
    pointerEvents: "none",
    zIndex: 0,          // stays behind everything
    objectFit: "contain",
     animation: "spinClockwise 90s linear infinite",
    transformOrigin: "center center",
  }}
/>

<img
  src={SquareSmall}   // make sure you imported it at the top
  alt="Small square"
  style={{
    position: "absolute",
    top: 195,
    left: 970,
    width: 602,
    height: 602,
    opacity: 1,          // matches your spec
    pointerEvents: "none",
    zIndex: 0,           // behind UI
    objectFit: "contain",
   animation: "spinClockwise 80s linear infinite",
    transformOrigin: "center center",
  }}
/>

<p
  style={{
    position: "absolute",
    top: 86,
    left: 32,
    width: 227,
    height: 24,
    margin: 0,
    fontFamily: "Roobert TRIAL, Arial, sans-serif",
    fontWeight: 600,         // SemiBold
    fontSize: 16,
    lineHeight: "24px",
    letterSpacing: "-0.02em", // -2%
    textTransform: "uppercase",
    color: "#1A1B1C",
    opacity: 1,
    whiteSpace: "nowrap",
    zIndex: 1,                // above background squares
    pointerEvents: "none",    // not interactive
  }}
>
  To start analysis
</p>

      {/* CLICK TO TYPE — hidden while processing */}
      {status === "idle" && (
        <p
          style={{
            position: "absolute",
            top: 422,
            left: 1205,
            width: 96,
            height: 24,
            margin: 0,
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            fontWeight: 600,
            fontSize: 16,
            lineHeight: "24px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#1A1B1C",
            opacity: 0.4,
            textAlign: "left",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 1,
          }}
        >
          Click to type
        </p>
      )}

      {/* STEP 1: NAME (hidden while processing) */}
      {status === "idle" && step === "name" && (
        <textarea
          ref={nameRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Introduce Yourself"
          style={textareaStyle}
        />
      )}

      {/* STEP 2: CITY (hidden while processing) */}
      {status === "idle" && step === "city" && (
        <textarea
          ref={cityRef}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Your City Name"
          style={textareaStyle}
        />
      )}

      {/* Underline — hidden while processing */}
      {status === "idle" && (
        <div
          style={{
            position: "absolute",
            top: 512,
            left: 1060,
            width: 430,
            height: 1,
            backgroundColor: "#1A1B1C",
            opacity: 1,
          }}
        />
      )}

      {/* PROCESSING: text + 3 bouncing dots */}
      {status === "processing" && (
        <>
          <p
            aria-live="polite"
            style={{
              position: "absolute",
              top: 470,
              left: "50%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 14,
              lineHeight: "16px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#1A1B1C",
              opacity: 0.9,
              whiteSpace: "nowrap",
              textAlign: "center",
              zIndex: 2,
            }}
          >
            processing submission
          </p>

          <div
            style={{
              position: "absolute",
              top: 520,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 8,
              zIndex: 2,
            }}
            aria-hidden="true"
          >
            <style>{`
              @keyframes dotBounce {
                0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
                40% { transform: translateY(-6px); opacity: 1; }
              }
            `}</style>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#1A1B1C",
                  display: "inline-block",
                  animation: "dotBounce 1s infinite ease-in-out",
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* SUCCESS: Thanks + Proceed */}
      {status === "done" && (
        <>
          <p
            aria-live="polite"
            style={{
              position: "absolute",
              top: 470,
              left: "50%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 400,
              fontSize: 24,
              lineHeight: "16px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#1A1B1C",
              opacity: 0.9,
              whiteSpace: "nowrap",
              textAlign: "center",
              zIndex: 2,
            }}
          >
            Thank you!
          </p>

          <p
            style={{
              position: "absolute",
              top: 520,
              left: "50%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 400,
              fontSize: 18,
              lineHeight: "24px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#1A1B1C",
              opacity: 0.7,
              whiteSpace: "nowrap",
              textAlign: "center",
              zIndex: 2,
            }}
          >
            Proceed for the next step
          </p>

          {/* Bottom-right PROCEED */}
          <div
            style={{
              position: "absolute",
              right: 32,
              top: 1080,
              display: "flex",
              alignItems: "center",
              gap: 16,
              zIndex: 2,
            }}
          >
            <span
              style={{
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 14,
                lineHeight: "16px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                textAlign: "right",
                color: "#1A1B1C",
                opacity: 0.7,
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              proceed
            </span>

            <Link
              to="/slide3" // change if needed
              style={{
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: enterProceedBtn ? 1 : 0,
                transform: enterProceedBtn
                  ? hoverProceed
                    ? "translateY(0) scale(1.1)"
                    : "translateY(0) scale(1)"
                  : "translateY(20px) scale(1)",
                transition: "transform 300ms ease, opacity 600ms ease",
                textDecoration: "none",
                cursor: "pointer",
              }}
              onMouseEnter={() => setHoverProceed(true)}
              onMouseLeave={() => setHoverProceed(false)}
              onFocus={() => setHoverProceed(true)}
              onBlur={() => setHoverProceed(false)}
              aria-label="Proceed"
            >
              <img
                src={RightButtonIcon}
                alt=""
                style={{
                  width: 44,
                  height: 44,
                  objectFit: "contain",
                  pointerEvents: "none",
                }}
              />
            </Link>
          </div>
        </>
      )}

      {/* ERROR */}
      {status === "error" && (
        <p
          aria-live="polite"
          style={{
            position: "absolute",
            top: 532,
            left: "50%",
            transform: "translateX(-50%)",
            margin: 0,
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            fontWeight: 600,
            fontSize: 14,
            lineHeight: "16px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#B00020",
            opacity: 0.9,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {`Submission failed${
            errorMsg ? ` — ${String(errorMsg).slice(0, 140)}` : ""
          }`}
        </p>
      )}
    </div>
  );
}
