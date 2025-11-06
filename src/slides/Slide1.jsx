import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TriangleLeft from "../assets/Left triangle.png";
import TriangleRight from "../assets/Right triangle.png";
import LeftButtonIcon from "../assets/left-button.png";
import RightButtonIcon from "../assets/right-button.png";

export default function Slide1() {
  const [hoveringLeftBtn, setHoveringLeftBtn] = useState(false);
  const [hoveringRightBtn, setHoveringRightBtn] = useState(false);

  const [vw, setVw] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1920
  );
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [enterAnim, setEnterAnim] = useState(false);
  useEffect(() => {
    requestAnimationFrame(() => setEnterAnim(true));
  }, []);

  const leftSideOpacity = hoveringRightBtn ? 0 : 1;
  const rightSideOpacity = hoveringLeftBtn ? 0 : 1;

  return (
    <div className="slide-stage slide1"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "1200px",
        paddingTop: "64px",
        background: "#FCFCFC",
        overflow: "hidden",
      }}
    >
      <img className="tri tri-left"
        src={TriangleLeft}
        alt="Left triangle"
        style={{
          position: "absolute",
          top: 179,
          left: -301,
          width: 602,
          height: 602,
          opacity: leftSideOpacity,
          transition: "opacity 400ms ease",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <img className="tri tri-right"
        src={TriangleRight}
        alt="Right triangle"
        style={{
          position: "absolute",
          top: 179,
          right: -301,
          width: 602,
          height: 602,
          opacity: rightSideOpacity,
          transition: "opacity 400ms ease",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <h1 className="s1-heading"
        style={{
          position: "absolute",
          top: "361px",
          left: "50%",
          width: 680,
          height: 240,
          margin: 0,
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontWeight: 300,
          fontSize: "128px",
          lineHeight: "120px",
          letterSpacing: "-0.07em",
          textAlign: "center",
          color: "#1A1B1C",
          whiteSpace: "pre-wrap",
          zIndex: 1,

          transform: "translateX(-50%)",

          opacity: enterAnim ? 1 : 0,
          transition: "opacity 5000ms",
          willChange: "opacity",
        }}
      >
        <span
          style={{
            display: "block",
            transform: hoveringLeftBtn
              ? `translateX(${vw * 0.15}px)`
              : hoveringRightBtn
              ? `translateX(${-vw * 0.15}px)`
              : "translateX(0)",
            transition: "transform 600ms ease-in-out",
            willChange: "transform",
          }}
        >
          Sophisticated
        </span>

        <span
          style={{
            display: "block",
            transform: hoveringLeftBtn
              ? `translateX(${vw * 0.185}px)`
              : hoveringRightBtn
              ? `translateX(${-vw * 0.185}px)`
              : "translateX(0)",
            transition: "transform 600ms ease-in-out",
            transitionDelay: "150ms",
            willChange: "transform",
          }}
        >
          skincare
        </span>
      </h1>

      <p className="s1-description"
        style={{
          position: "absolute",
          top: "1062px",
          left: "32px",
          width: "316px",
          height: "72px",
          margin: 0,
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontWeight: 400,
          fontSize: "14px",
          lineHeight: "24px",
          letterSpacing: "0",
          textTransform: "uppercase",
          color: "#1A1B1C",
          whiteSpace: "pre-wrap",
          zIndex: 1,
        }}
      >
        {
          "Skinstric developed an A.I. that creates a highly-personalised routine tailored to what your skin needs."
        }
      </p>

      <div className="s1-left-btn"
        style={{
          position: "absolute",
          top: 458,
          left: 32,
          display: "flex",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          zIndex: 2,
          opacity: leftSideOpacity,
          transition: "opacity 300ms ease",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: hoveringLeftBtn
              ? "translateY(-1px) scale(1.1)"
              : "translateY(0) scale(1)",
            transition: "transform 250ms ease",
          }}
          onMouseEnter={() => setHoveringLeftBtn(true)}
          onMouseLeave={() => setHoveringLeftBtn(false)}
        >
          <img className="icon-cta"
            src={LeftButtonIcon}
            alt=""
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
            userSelect: "none",
          }}
        >
          discover a.i.
        </span>
      </div>

      <div className="s1-right-btn"
        style={{
          position: "absolute",
          top: 458,
          right: 87,
          display: "flex",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          zIndex: 2,
          opacity: rightSideOpacity,
          transition: "opacity 300ms ease",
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
            userSelect: "none",
          }}
        >
          take test
        </span>

        <Link
          to="/slide2"
          state={{ reset: true }}
          style={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: hoveringRightBtn
              ? "translateY(-1px) scale(1.1)"
              : "translateY(0) scale(1)",
            transition: "transform 250ms ease",
            textDecoration: "none",
          }}
          onMouseEnter={() => setHoveringRightBtn(true)}
          onMouseLeave={() => setHoveringRightBtn(false)}
        >
          <img className="icon-cta"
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
    </div>
  );
}
