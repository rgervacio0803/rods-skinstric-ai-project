import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftButtonIcon from "../assets/left-button.png";
import CameraSlide4 from "../assets/slide4/camera-slide4.png";
import SettingUpCamera from "../assets/slide4/Setting-up-camera.png";
import CameraGroupText from "../assets/slide4/camera-group-text.png";
import Slide4TriangleLg from "../assets/slide4/slide4-triangle-lg.png";
import Slide4TriangleMd from "../assets/slide4/slide4-triangle-md.png";
import Slide4TriangleSm from "../assets/slide4/slide4-triangle-sm.png";
import CaptureGroupText from "../assets/capture-group-text.png";
import TakePic from "../assets/take-pic.png";
import GreatShot from "../assets/slide4/great-shot.png";

/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/alt-text */


export default function Slide4() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [loading, setLoading] = useState(true);
  const [capturedImage, setCapturedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [canCapture, setCanCapture] = useState(false);

  
  const [hoverBack, setHoverBack] = useState(false);
  const [enterBackBtn, setEnterBackBtn] = useState(false);

  const GALLERY_API =
    "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo";

  const handleTakePicture = async () => {
    if (!videoRef.current) return;
    if (!canCapture) {
      console.warn("Video not ready yet.");
      return;
    }

    const vw = videoRef.current.videoWidth;
    const vh = videoRef.current.videoHeight;
    if (!vw || !vh) {
      console.warn("videoWidth/videoHeight are 0—cannot capture yet.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = vw;
    canvas.height = vh;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    function stripDataUrl(dataUrl) {
      
      const i = dataUrl.indexOf("base64,");
      return i >= 0 ? dataUrl.slice(i + 7) : dataUrl;
    }

    const dataURL = canvas.toDataURL("image/png");
    setCapturedImage(dataURL);
    localStorage.setItem("uploadedImageB64", dataURL);

    try {
      setUploading(true);

      const raw = stripDataUrl(dataURL);

     
      let res = await fetch(GALLERY_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: raw,
          image: raw,
          mime: "image/png",
        }),
      });

      
      if (!res.ok) {
        res = await fetch(GALLERY_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: raw }),
        });
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json().catch(() => ({}));
      console.log("Upload result:", data);
      setSuccess(true);
    } catch (err) {
      setErrorMsg(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    requestAnimationFrame(() => setEnterBackBtn(true));
  }, []);

  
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
    <div className="slide-stage slide4"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "1200px",
        paddingTop: "64px", 
        background: "#fcfcfc", 
        overflow: "hidden",
      }}
    >
      <style>{`
  @keyframes flashInOut {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; } /* stays visible, just dimmer */
  }
`}</style>

      <style>{`
  @keyframes rotateTriangle {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`}</style>

      
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        onLoadedMetadata={() => {
          setCanCapture(true);
          setLoading(false);
        }}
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
          
          <img className="tri"
            src={Slide4TriangleLg}
            alt="Large Triangle"
            style={{
              position: "absolute",
              top: 250,
              left: "38%",
              width: 604.0312418546483,
              height: 604.0312418546483,
              opacity: 1.0,
              transform: "rotate(15deg)",
              zIndex: 0,
              pointerEvents: "none",
              animation: "rotateTriangle 20s linear infinite",
            }}
          />

         
          <img className="tri"
            src={Slide4TriangleMd}
            alt="Medium Triangle"
            style={{
              position: "absolute",
              top: 302,
              left: "40%",
              width: 498,
              height: 498,
              opacity: 0.6,
              pointerEvents: "none",
              zIndex: 0,
              animation: "rotateTriangle 25s linear infinite", 
            }}
          />

         
          <img className="tri"
            src={Slide4TriangleSm}
            alt="Small Triangle"
            style={{
              position: "absolute",
              top: 339,
              left: "42%",
              width: 405.1812384326218,
              height: 405.1812384326218,
              opacity: 1,
              pointerEvents: "none",
              zIndex: 0,
              animation: "rotateTriangle 20s linear infinite", 
              transform: "rotate(-15deg)", 
            }}
          />

         
          <img className="tri"
            src={CameraSlide4}
            alt="Processing Camera"
            style={{
              position: "absolute",
              top: 420,
              left: "47%",
              width: 152,
              height: 152,
              objectFit: "contain",
              zIndex: 2,
             
              animation: "flashInOut 1.5s infinite ease-in-out",
            }}
          />

          
          <img className="tri"
            src={SettingUpCamera}
            alt="Setting up camera"
            style={{
              position: "absolute",
              top: 575,
              left: "46%",
              width: 227,
              height: 24,
              objectFit: "contain",
              zIndex: 2,
            }}
          />

          
          <img
            src={CameraGroupText}
            alt="Camera Group Text"
            style={{
              position: "absolute",
              top: 900,
              left: "40%",
              width: 491.94110107421875,
              height: 64,
              objectFit: "contain",
              zIndex: 2,
            }}
          />
        </>
      )}

      
      {!loading && (
        <Link
          to="/slide3"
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
                filter: "brightness(0) invert(1)", 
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
      )}

      
      {!loading && (
        <img
          src={CaptureGroupText}
          alt="Capture group text"
          style={{
            position: "absolute",
            top: 954,
            left: "40%",
            width: 491.94110107421875,
            height: 64,
            objectFit: "contain",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      )}

      
      {!loading && (
        <img
          src={TakePic}
          alt="Take picture"
          style={{
            position: "absolute",
            top: 590,
            right: 32,
            width: 169,
            height: 62,
            objectFit: "contain",
            zIndex: 10, 
            cursor: "pointer",
            pointerEvents: "auto",
            transition: "transform 200ms ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-4px) scale(1.04)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0) scale(1)")
          }
          onClick={handleTakePicture} 
        />
      )}

      {success && capturedImage && (
        <div
          style={{
            position: "absolute",
            inset: 0, 
            zIndex: 50,
            background: "#FCFCFC",
            overflow: "hidden",
            paddingTop: "64px", 
          }}
        >
          
          <img className="tri"
            src={capturedImage}
            alt="Captured preview"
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

          
          <p
            style={{
              position: "absolute",
              top: 1000,
              left: "50%",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              lineHeight: "24px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: "#FCFCFC",
              zIndex: 2,
              textShadow: "0 1px 3px rgba(0,0,0,0.35)",
            }}
          >
            Preview
          </p>

         
          <img className="tri"
            src={GreatShot}
            alt="Great Shot"
            style={{
              position: "absolute",
              top: 100, 
              left: "50%", 
              width: 86,
              height: 24,
              opacity: 1,
              objectFit: "contain",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

         
          <button
            style={{
              position: "absolute",
              top: 1050,
              left: "48%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              padding: "10px 20px",
              color: "#000000",
              background: "#E7E7E7",
              border: "1px solid #CCC",
              borderRadius: 4,
              cursor: "pointer",
            }}
            onClick={() => {
              setSuccess(false);
              setCapturedImage(null);
            }}
          >
            Retake
          </button>

         
          <button
            style={{
              position: "absolute",
              top: 1050,
              left: "55%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              padding: "10px 20px",
              color: "#FCFCFC",
              background: "#000000",
              border: "1px solid #000",
              borderRadius: 4,
              cursor: "pointer",
            }}
            onClick={() => {
              if (!capturedImage) return;
             
              localStorage.setItem("cameraImageDataURL", capturedImage);
              navigate("/slide3");
            }}
          >
            Use this photo
          </button>

         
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
              textDecoration: "none",
              zIndex: 3,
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
                  filter: "brightness(0) invert(1)", 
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
                opacity: 0.85,
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              back
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
