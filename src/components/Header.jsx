import LeftBracket from "../assets/Rectangle 2710.png";
import RightBracket from "../assets/Rectangle 2711.png";

export default function Header() {
  return (
    <header
      style={{
        width: "100%",
        height: "64px",
        backgroundColor: "#FCFCFC",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "23px",
          left: "32px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            lineHeight: "16px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#1A1B1C",
            margin: "0 8px 0 0",
            padding: "8px 16px",
          }}
        >
          Skinstric
        </span>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            height: "17px",
          }}
        >
          <img
            src={LeftBracket}
            alt="["
            style={{
              width: "auto",
              height: "17px",
              objectFit: "contain",
            }}
          />

          <span
            style={{
              width: "61px",
              height: "17px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: "12px",
              lineHeight: "16px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#1A1B1C",
              opacity: 0.6,
              margin: "0 2px",
              whiteSpace: "nowrap",
            }}
          >
            Intro
          </span>

          <img
            src={RightBracket}
            alt="]"
            style={{
              width: "auto",
              height: "17px",
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      <button
        style={{
          position: "absolute",
          top: "15px",
          right: "32px",
          width: "92px",
          height: "32px",
          backgroundColor: "#1A1B1C",
          color: "#fcfcfc",
          border: "none",
          cursor: "pointer",
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontWeight: 600,
          fontSize: "10px",
          lineHeight: "16px",
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
        }}
      >
        ENTER CODE
      </button>
    </header>
  );
}
