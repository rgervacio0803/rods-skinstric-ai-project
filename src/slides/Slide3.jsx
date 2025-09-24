import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LeftButtonIcon from "../assets/left-button.png";
import CameraImage from "../assets/camera.png";
import CameraTitle from "../assets/camera-title.png";
import GalleryImage from "../assets/gallery-image.png";
import GalleryTitle from "../assets/gallery-title.png";
import CameraTriangleLg from "../assets/camera-triangle-lg.png";
import CameraTriangleMd from "../assets/camera-triangle-md.png";
import CameraTriangleSm from "../assets/camera-triangle-sm.png";
import GalleryTriangleLg from "../assets/gallery-triangle-lg.png";
import GalleryTriangleMd from "../assets/gallery-triangle-md.png";
import GalleryTriangleSm from "../assets/gallery-triangle-sm.png";
import Floater from "../assets/slide3/floater.png";

export default function Slide3() {
  // Back button animation
  const [hoverBack, setHoverBack] = useState(false);
  const [enterBackBtn, setEnterBackBtn] = useState(false);

  // Proceed button animation (appears after success)
  const [hoverProceed, setHoverProceed] = useState(false);
  const [enterProceedBtn, setEnterProceedBtn] = useState(false);

  // Camera
  const [hoverCamera, setHoverCamera] = useState(false);
  const [enterCamera, setEnterCamera] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setEnterBackBtn(true));
  }, []);

  // Gallery
  const [hoverGallery, setHoverGallery] = useState(false);
  const [enterGallery, setEnterGallery] = useState(false);

  // Trigger fade-up when mounted
  useEffect(() => {
    requestAnimationFrame(() => {
      setEnterCamera(true);
      setEnterGallery(true);
    });
  }, []);

  const [showFloater, setShowFloater] = useState(false);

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

      {/* Always-visible heading */}
      <p
        style={{
          position: "absolute",
          top: 86,
          left: 32,
          width: 227,
          height: 24,
          margin: 0,
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontWeight: 600, // SemiBold
          fontSize: 16,
          lineHeight: "24px",
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
          color: "#1A1B1C",
          opacity: 1,
          whiteSpace: "nowrap",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        To start analysis
      </p>

      {/* Camera triangle large */}
      <img
        src={CameraTriangleLg}
        alt="Camera Triangle Large"
        style={{
          position: "absolute",
          top: 240,
          left: 239,
          width: 482,
          height: 482,
          opacity: 1,
          objectFit: "contain",
          zIndex: 0, // keep behind other UI
          pointerEvents: "none",
          animation: "spinClockwise 100s linear infinite",
          transformOrigin: "center center",
        }}
      />

      {/* CameraTriangleMd */}
      <img
        src={CameraTriangleMd}
        alt="Camera Triangle Medium"
        style={{
          position: "absolute",
          top: 258.83,
          left: 257.83,
          width: 444.34,
          height: 444.34,
          opacity: 0.8,
          pointerEvents: "none",
          zIndex: 0, // keep it behind camera and ellipse
          objectFit: "contain",
          animation: "spinClockwise 90s linear infinite",
          transformOrigin: "center center",
        }}
      />

      {/* CameraTriangleSm */}
      <img
        src={CameraTriangleSm}
        alt="Camera Triangle Small"
        style={{
          position: "absolute",
          top: 278.41,
          left: 277.41,
          width: 405.18,
          height: 405.18,
          opacity: 1,
          pointerEvents: "none",
          zIndex: 0, // keep it behind ellipse & camera
          objectFit: "contain",
          animation: "spinClockwise 80s linear infinite",
          transformOrigin: "center center",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 240,
          left: 240,
          width: 481,
          height: 481,
          backgroundColor: "#D9D9D9",
          opacity: 0, // completely transparent
          pointerEvents: "none", // won't block clicks
          zIndex: 0, // stays behind everything
        }}
      />

      {/* Camera title image */}
      <img
        src={CameraTitle}
        alt="Camera title"
        style={{
          position: "absolute",
          top: 366,
          left: 520,
          width: 239,
          height: 76,
          opacity: 1,
          objectFit: "contain",
          zIndex: 3, // above ellipse + camera
          pointerEvents: "none",
          border: "1px solid transparent", // preserves your "border-width: 1px" spec
        }}
      />

      {/* Camera image */}
      <img
        src={CameraImage}
        alt="Camera"
        style={{
          position: "absolute",
          top: 413,
          left: 412,
          width: 136,
          height: 136,
          opacity: enterCamera ? 1 : 0,
          transform: enterCamera
            ? hoverCamera
              ? "translateY(0) scale(1.1)"
              : "translateY(0) scale(1)"
            : "translateY(20px) scale(1)",
          transition: "transform 300ms ease, opacity 600ms ease",
          cursor: "pointer",
        }}
        onMouseEnter={() => setHoverCamera(true)}
        onMouseLeave={() => setHoverCamera(false)}
        onFocus={() => setHoverCamera(true)}
        onBlur={() => setHoverCamera(false)}
        onClick={() => setShowFloater((v) => !v)}
      />

      {showFloater && (
        <img
          src={Floater}
          alt="Camera floater"
          style={{
            position: "absolute",
            top: 442,
            left: 592,
            width: 352,
            height: 136,
            opacity: 1,
            objectFit: "contain",
            zIndex: 6, // above camera and titles; tweak if needed
            pointerEvents: "none", // purely decorative; remove if it must be clickable
          }}
        />
      )}

      {/* GalleryTriangleLg */}
      <img
        src={GalleryTriangleLg}
        alt="Gallery Triangle Large"
        style={{
          position: "absolute",
          top: 240,
          left: 1199,
          width: 482,
          height: 482,
          opacity: 1,
          pointerEvents: "none",
          zIndex: 0, // keep it behind the gallery image & title
          objectFit: "contain",
          animation: "spinClockwise 100s linear infinite",
          transformOrigin: "center center",
        }}
      />

      {/* GalleryTriangleMd */}
      <img
        src={GalleryTriangleMd}
        alt="Gallery Triangle Medium"
        style={{
          position: "absolute",
          top: 258.83,
          left: 1217.83,
          width: 444.34375,
          height: 444.34375,
          opacity: 0.8,
          pointerEvents: "none",
          zIndex: 0, // stays behind GalleryImage and GalleryTitle
          objectFit: "contain",
          animation: "spinClockwise 90s linear infinite",
          transformOrigin: "center center",
        }}
      />

      {/* GalleryTriangleSm */}
      <img
        src={GalleryTriangleSm}
        alt="Gallery Triangle Small"
        style={{
          position: "absolute",
          top: 278.41,
          left: 1237.41,
          width: 405.1812438964844,
          height: 405.1812438964844,
          opacity: 1,
          pointerEvents: "none",
          zIndex: 0, // behind GalleryImage and GalleryTitle
          objectFit: "contain",
          animation: "spinClockwise 80s linear infinite",
          transformOrigin: "center center",
        }}
      />

      {/* Gallery title */}
      <img
        src={GalleryTitle}
        alt="Gallery Title"
        style={{
          position: "absolute",
          top: 521,
          left: 1193,
          width: 210,
          height: 93,
          opacity: 1,
          objectFit: "contain",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />

      {/* Gallery image */}
      <img
        src={GalleryImage}
        alt="Gallery"
        style={{
          position: "absolute",
          top: 413,
          left: 1372,
          width: 136,
          height: 136,
          opacity: enterGallery ? 1 : 0,
          transform: enterGallery
            ? hoverGallery
              ? "translateY(0) scale(1.1)"
              : "translateY(0) scale(1)"
            : "translateY(20px) scale(1)",
          transition: "transform 300ms ease, opacity 600ms ease",
          cursor: "pointer",
        }}
        onMouseEnter={() => setHoverGallery(true)}
        onMouseLeave={() => setHoverGallery(false)}
        onFocus={() => setHoverGallery(true)}
        onBlur={() => setHoverGallery(false)}
      />

      {/* Example back button (optional) */}
      <Link
        to="/slide2"
        state={{ triggerFade: true }}
        style={{
          position: "absolute",
          top: 1080, // same Y position as Slide 2
          left: 32,
          width: 120,
          height: 44,
          display: "flex",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          textDecoration: "none",
          zIndex: 20, // make sure it's above triangles/images
        }}
        onMouseEnter={() => setHoverBack(true)}
        onMouseLeave={() => setHoverBack(false)}
        onFocus={() => setHoverBack(true)}
        onBlur={() => setHoverBack(false)}
        aria-label="Back to Slide 2"
      >
        {/* Animated ICON */}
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

        {/* Static label */}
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
    </div>
  );
}
