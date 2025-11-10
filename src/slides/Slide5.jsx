import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftButtonIcon from "../assets/left-button.png";
import DemographicsButton from "../assets/slide5/demographic-button.png";
import Slide5TriangleSm from "../assets/slide5/slide5-triangle-sm.png";
import CosmeticButton from "../assets/slide5/cosmetic-button.png";
import Slide5TriangleMd from "../assets/slide5/slide5-triangle-md.png";
import WeatherButton from "../assets/slide5/weather-button.png";
import Slide5TriangleLg from "../assets/slide5/slide5-triangle-lg.png";
import SkinTypeButton from "../assets/slide5/skintype-button.png";
import AIAnalysis from "../assets/slide5/ai-analysis.png";
import AIText from "../assets/slide5/ai-text.png";
import RightButtonIcon from "../assets/right-button.png";

/* eslint-disable no-unused-vars */

export default function Slide5() {
  const navigate = useNavigate();
  const [hoverBack, setHoverBack] = useState(false);
  const [enterBackBtn, setEnterBackBtn] = useState(false);
  const [hoverDemo, setHoverDemo] = useState(false);
  const [hoverCosmetic, setHoverCosmetic] = useState(false);
  const [hoverWeather, setHoverWeather] = useState(false);
  const [hoverSkinType, setHoverSkinType] = useState(false);
  const [hoverProceed, setHoverProceed] = useState(false);
  const [enterProceedBtn, setEnterProceedBtn] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setEnterBackBtn(true);
      setEnterProceedBtn(true);
    });
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "1200px",
        background: "#FCFCFC",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
      }}
    >
      
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1600px",
          minHeight: "1200px",
        }}
      >
       
        <img
          src={AIAnalysis}
          alt="AI Analysis"
          style={{
            position: "fixed",
            top: 30,
            left: 52,
            width: 100,
            height: 24,
            opacity: 1,
            objectFit: "contain",
            zIndex: 5,
          }}
        />

       
        <img
          src={AIText}
          alt="AI Text"
          style={{
            position: "fixed",
            top: 60,
            left: 52,
            width: 250,
            height: 48,
            opacity: 1,
            objectFit: "contain",
            zIndex: 5,
          }}
        />

        <style>{`
          @keyframes flashInOut {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>

        
        <a
          href="/slide3"
          style={{
            position: "fixed",
            bottom: 120,
            left: 32,
            width: 120,
            height: 44,
            display: "flex",
            alignItems: "center",
            gap: 16,
            textDecoration: "none",
            cursor: "pointer",
            zIndex: 10,
          }}
          onMouseEnter={() => setHoverBack(true)}
          onMouseLeave={() => setHoverBack(false)}
          onFocus={() => setHoverBack(true)}
          onBlur={() => setHoverBack(false)}
          aria-label="Back to Slide 3"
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
              textTransform: "uppercase",
              color: "#000",
              opacity: 0.7,
              userSelect: "none",
            }}
          >
            Back
          </span>
        </a>

        
        <img
          src={DemographicsButton}
          alt="Demographics Button"
          style={{
            position: "absolute",
            top: 268,
            left: "45%",
            marginLeft: -72, 
            width: 217.61,
            height: 217.61,
            transform: "rotate(0deg)",
            opacity: 1,
            cursor: "pointer",
            transition: "transform 200ms ease, filter 200ms ease",
            zIndex: 4,
          }}
          onMouseEnter={(e) => {
            setHoverDemo(true);
            e.currentTarget.style.filter = "brightness(0.8)";
            e.currentTarget.style.transform = "rotate(0deg) scale(1.08)";
          }}
          onMouseLeave={(e) => {
            setHoverDemo(false);
            e.currentTarget.style.filter = "brightness(1)";
            e.currentTarget.style.transform = "rotate(0deg) scale(1)";
          }}
          onFocus={() => setHoverDemo(true)}
          onBlur={() => setHoverDemo(false)}
          onClick={() => {
            window.location.assign("/slide6");
          }}
        />

        
        <img
          src={CosmeticButton}
          alt="Cosmetic Button"
          style={{
            position: "absolute",
            top: 380,
            left: "45%",
            marginLeft: 47, 
            width: 217.61,
            height: 217.61,
            transform: "rotate(0deg)",
            opacity: 1,
            cursor: "not-allowed",
            transition: "transform 200ms ease, filter 200ms ease",
            zIndex: 4,
          }}
          onMouseEnter={(e) => {
            setHoverCosmetic(true);
            e.currentTarget.style.filter = "brightness(0.8)";
          }}
          onMouseLeave={(e) => {
            setHoverCosmetic(false);
            e.currentTarget.style.filter = "brightness(1)";
          }}
          onClick={() => {
            console.log("Cosmetic clicked!");
          }}
        />

        
        <img
          src={WeatherButton}
          alt="Weather Button"
          style={{
            position: "absolute",
            top: 493,
            left: "45%",
            marginLeft: -68, 
            width: 217.61,
            height: 217.61,
            transform: "rotate(0deg)",
            opacity: 1,
            cursor: "not-allowed",
            transition: "transform 200ms ease, filter 200ms ease",
            zIndex: 4,
          }}
          onMouseEnter={(e) => {
            setHoverWeather(true);
            e.currentTarget.style.filter = "brightness(0.8)";
          }}
          onMouseLeave={(e) => {
            setHoverWeather(false);
            e.currentTarget.style.filter = "brightness(1)";
          }}
          onClick={() => {
            console.log("Weather clicked!");
          }}
        />

       
        <img
          src={SkinTypeButton}
          alt="Skin Type Button"
          style={{
            position: "absolute",
            top: 380.99,
            left: "45%",
            marginLeft: -188, 
            width: 217.61,
            height: 217.61,
            transform: "rotate(0deg)",
            opacity: 1,
            cursor: "not-allowed",
            transition: "transform 200ms ease, filter 200ms ease",
            zIndex: 4,
          }}
          onMouseEnter={(e) => {
            setHoverSkinType(true);
            e.currentTarget.style.filter = "brightness(0.8)";
          }}
          onMouseLeave={(e) => {
            setHoverSkinType(false);
            e.currentTarget.style.filter = "brightness(1)";
          }}
          onClick={() => {
            console.log("Skin Type clicked!");
          }}
        />

        
        {hoverCosmetic && (
          <img
            src={Slide5TriangleMd}
            alt="Decorative triangle"
            style={{
              position: "absolute",
              top: 139,
              left: "45%",
              marginLeft: -298, 
              width: 682,
              height: 682,
              opacity: 1,
              transform: "rotate(0deg)",
              zIndex: 3,
              pointerEvents: "none",
              objectFit: "contain",
              transition: "opacity 0.3s ease",
            }}
          />
        )}

       
        {hoverWeather && (
          <img
            src={Slide5TriangleLg}
            alt="Large triangle"
            style={{
              position: "absolute",
              top: 99,
              left: "45%",
              marginLeft: -348,
              width: 762,
              height: 762,
              opacity: 1.2,
              background: "transparent",
              pointerEvents: "none",
              transform: "rotate(0deg)",
              zIndex: 3,
              objectFit: "contain",
              transition: "opacity 0.3s ease",
            }}
          />
        )}

        
        {hoverSkinType && (
          <img
            src={Slide5TriangleMd}
            alt=""
            style={{
              position: "absolute",
              top: 139,
              left: "45%",
              marginLeft: -298,
              width: 682,
              height: 682,
              opacity: 1,
              zIndex: 3,
              pointerEvents: "none",
              objectFit: "contain",
            }}
          />
        )}

        
        {hoverDemo && (
          <img
            src={Slide5TriangleSm}
            alt=""
            style={{
              position: "absolute",
              top: 179,
              left: "45%",
              marginLeft: -268,
              width: 602,
              height: 602,
              opacity: 1,
              transform: "rotate(0deg)",
              zIndex: 3,
              pointerEvents: "none",
              objectFit: "contain",
              transition: "opacity 0.3s ease",
            }}
          />
        )}

       
        <div
          style={{
            position: "fixed",
            bottom: 120,
            right: 62,
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 10,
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
            Get Summary
          </span>

          <a
            href="/slide6"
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
            aria-label="Get summary"
          >
            <img
              src={RightButtonIcon}
              alt="Get summary"
              style={{
                width: 44,
                height: 44,
                objectFit: "contain",
                pointerEvents: "none",
                zIndex: 10,
              }}
            />
          </a>
        </div>
      </div>
    </div>
  );
}
