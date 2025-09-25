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
import FloaterText from "../assets/slide3/floater-text.png";
import FloaterDivider from "../assets/slide3/floater-divider.png";
import FloaterDeny from "../assets/slide3/floater-deny.png";
import FloaterAllow from "../assets/slide3/floater-allow.png";

export default function Slide3() {
  const [showFloater, setShowFloater] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);

  const [hoverBack, setHoverBack] = useState(false);
  const [enterBackBtn, setEnterBackBtn] = useState(false);

  const [hoverProceed, setHoverProceed] = useState(false);
  const [enterProceedBtn, setEnterProceedBtn] = useState(false);

  const [hoverCamera, setHoverCamera] = useState(false);
  const [enterCamera, setEnterCamera] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setEnterBackBtn(true));
  }, []);

  const [hoverGallery, setHoverGallery] = useState(false);
  const [enterGallery, setEnterGallery] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setEnterCamera(true);
      setEnterGallery(true);
    });
  }, []);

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

      <p
        style={{
          position: "absolute",
          top: 86,
          left: 32,
          width: 227,
          height: 24,
          margin: 0,
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontWeight: 600,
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
          zIndex: 0,
          pointerEvents: "none",
          animation: "spinClockwise 100s linear infinite",
          transformOrigin: "center center",
        }}
      />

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
          zIndex: 0,
          objectFit: "contain",
          animation: "spinClockwise 90s linear infinite",
          transformOrigin: "center center",
        }}
      />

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
          zIndex: 0,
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
          opacity: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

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
          zIndex: 3,
          pointerEvents: "none",
          border: "1px solid transparent",
        }}
      />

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
        <>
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
              zIndex: 6,
            }}
          />

          <img
            src={FloaterText}
            alt="Floater text"
            style={{
              position: "absolute",
              top: 456,
              left: 607,
              width: 321,
              height: 24,
              opacity: 1,
              objectFit: "contain",
              zIndex: 7,
            }}
          />

          <img
            src={FloaterDivider}
            alt="Floater divider"
            style={{
              position: "absolute",
              top: 542,
              left: 592,
              width: 352,
              height: 1,
              opacity: 1,
              objectFit: "contain",
              zIndex: 7,
            }}
          />

          <img
            src={FloaterDeny}
            alt="Deny"
            style={{
              position: "absolute",
              top: 543,
              left: 783,
              width: 68,
              height: 35,
              opacity: 0.7,
              cursor: "pointer",
              zIndex: 8,
            }}
            onClick={() => setShowFloater(false)}
          />

          <img
            src={FloaterAllow}
            alt="Allow"
            style={{
              position: "absolute",
              top: 543,
              left: 864,
              width: 80,
              height: 35,
              opacity: 1,
              cursor: "pointer",
              zIndex: 8,
            }}
            onClick={() => {
              setShowFloater(false);

              window.location.assign("/slide4");
            }}
          />
        </>
      )}

      {cameraStream && (
        <video
          autoPlay
          playsInline
          ref={(video) => {
            if (video) {
              video.srcObject = cameraStream;
            }
          }}
          style={{
            position: "absolute",
            top: 240,
            left: 240,
            width: 481,
            height: 481,
            objectFit: "cover",
            borderRadius: "8px",
            zIndex: 5,
          }}
        />
      )}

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
          zIndex: 0,
          objectFit: "contain",
          animation: "spinClockwise 100s linear infinite",
          transformOrigin: "center center",
        }}
      />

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
          zIndex: 0,
          objectFit: "contain",
          animation: "spinClockwise 90s linear infinite",
          transformOrigin: "center center",
        }}
      />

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
          zIndex: 0,
          objectFit: "contain",
          animation: "spinClockwise 80s linear infinite",
          transformOrigin: "center center",
        }}
      />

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

      <Link
        to="/slide2"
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
          zIndex: 20,
        }}
        onMouseEnter={() => setHoverBack(true)}
        onMouseLeave={() => setHoverBack(false)}
        onFocus={() => setHoverBack(true)}
        onBlur={() => setHoverBack(false)}
        aria-label="Back to Slide 2"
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
    </div>
  );
}
