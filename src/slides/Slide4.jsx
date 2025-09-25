import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LeftButtonIcon from "../assets/left-button.png";
import CameraSlide4 from "../assets/slide4/camera-slide4.png";
import SettingUpCamera from "../assets/slide4/Setting-up-camera.png";
import CameraGroupText from "../assets/slide4/camera-group-text.png";

import CaptureGroupText from "../assets/capture-group-text.png";
import TakePic from "../assets/take-pic.png";

export default function Slide4() {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (!active) return;
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }

        requestAnimationFrame(() => setLoading(false));
      } catch (err) {
        console.error("Camera error:", err);
      }
    })();

    return () => {
      active = false;
      try {
        stream?.getTracks()?.forEach((t) => t.stop());
      } catch {}
    };
  }, []);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "1200px",
        paddingTop: "64px",
        background: "#fcfcfc",
        overflow: "hidden",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />

      {loading && (
        <>
          <img
            src={CameraSlide4}
            alt="Camera processing icon"
            style={{
              position: "absolute",
              top: 405,
              left: 884,
              width: 152,
              height: 152,
              opacity: 1,
              objectFit: "contain",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          <img
            src={SettingUpCamera}
            alt="Setting up camera"
            style={{
              position: "absolute",
              top: 566,
              left: 846,
              width: 227,
              height: 24,
              opacity: 1,
              objectFit: "contain",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
        </>
      )}

      <Link
        to="/slide3"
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
          zIndex: 3,
        }}
        aria-label="Back to Slide 3"
      >
        <div
          style={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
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
            color: "#FFFFFF",
            opacity: 0.8,
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
        >
          back
        </span>
      </Link>

      <img
        src={CaptureGroupText}
        alt="Capture group text"
        style={{
          position: "absolute",
          top: 854,
          left: 688,
          width: 491.94110107421875,
          height: 64,
          objectFit: "contain",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <img
        src={TakePic}
        alt="Take picture"
        style={{
          position: "absolute",
          top: 449,
          left: 1719,
          width: 169,
          height: 62,
          objectFit: "contain",
          zIndex: 2,
          cursor: "pointer",
        }}
        onClick={() => {
          console.log("Take picture clicked");
        }}
      />
    </div>
  );
}
