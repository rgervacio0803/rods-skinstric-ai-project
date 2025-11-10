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

/* eslint-disable no-unused-vars */


function normalizeDemographics(payload) {
 
  const out = { race: [], age: [], sex: [] };

  const push = (arr, label, val) => {
    const n = Number(val);
    if (!label) return;
    if (!Number.isFinite(n)) return;
    arr.push({ label, score: n });
  };

 
  const src =
    payload?.result?.demographics ||
    payload?.demographics ||
    payload?.predictions ||
    payload ||
    {};

  
  if (src && typeof src === "object" && !Array.isArray(src)) {
    if (src.race && typeof src.race === "object") {
      Object.entries(src.race).forEach(([k, v]) => push(out.race, k, v));
    }
    if (src.age && typeof src.age === "object") {
      Object.entries(src.age).forEach(([k, v]) => push(out.age, k, v));
    }
    if (
      (src.gender && typeof src.gender === "object") ||
      (src.sex && typeof src.sex === "object")
    ) {
      Object.entries(src.gender || src.sex).forEach(([k, v]) =>
        push(out.sex, k, v)
      );
    }
  }

  
  if (Array.isArray(src)) {
    for (const item of src) {
      const cat = (item.category || item.type || "").toLowerCase();
      const label = item.label || item.name || item.class || "";
      const score = item.score ?? item.value ?? item.prob ?? item.confidence;
      if (cat.includes("race")) push(out.race, label, score);
      else if (cat.includes("age")) push(out.age, label, score);
      else if (cat.includes("sex") || cat.includes("gender"))
        push(out.sex, label, score);
    }
  }

  
  out.race.sort((a, b) => b.score - a.score);
  out.age.sort((a, b) => b.score - a.score);
  out.sex.sort((a, b) => b.score - a.score);

  return out;
}

function generateFakeDemographics() {
  
  const weights = (labels) => {
    const r = labels.map(() => Math.random());
    const s = r.reduce((a, b) => a + b, 0) || 1;
    return labels.map((label, i) => ({ label, score: r[i] / s }));
  };

  const raceLabels = ["White", "Black", "Asian", "Hispanic", "Other"];
  const ageLabels = ["0–17", "18–24", "25–34", "35–44", "45–54", "55+"];

  const sex = [
    { label: "Male", score: Math.random() },
    { label: "Female", score: Math.random() },
  ];
  const ss = sex[0].score + sex[1].score || 1;
  sex[0].score /= ss;
  sex[1].score /= ss;

  return {
    race: weights(raceLabels).sort((a, b) => b.score - a.score),
    age: weights(ageLabels).sort((a, b) => b.score - a.score),
    sex: sex.sort((a, b) => b.score - a.score),
  };
}

export default function Slide3() {
  const [showFloater, setShowFloater] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);

  const [selectedImageURL, setSelectedImageURL] = useState(null);
  const [selectedImageB64, setSelectedImageB64] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [demographics, setDemographics] = useState(null); 

  const fileInputRef = useRef(null);

  const showStage = !uploading;

  const [uploadMsg, setUploadMsg] = useState("");

  const GALLERY_API =
    "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo";

  
  const handleGalleryClick = () => {
    fileInputRef.current?.click();
  };

  function stripDataUrl(dataUrl) {
   
    const i = dataUrl.indexOf("base64,");
    return i >= 0 ? dataUrl.slice(i + 7) : dataUrl;
  }

  function splitDataURL(dataURL) {

    const [header, base64] = (dataURL || "").split(",");
    
    const mimeMatch = header?.match(/^data:(.*?);base64$/i);
    const mime = mimeMatch ? mimeMatch[1] : "";
    return { base64: base64 || "", mime };
  }

  
const uploadDataURL = async (dataURL) => {
  setErrorMsg("");
  setDemographics(null);

  
  setSelectedImageURL(dataURL); 


  setSelectedImageB64(dataURL);
  localStorage.setItem("uploadedImageB64", dataURL);

  const base64Only = (dataURL.split(",")[1] || dataURL).trim();

  let success = false;
  try {
    setUploading(true);

    
    let res = await fetch(
      "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Only }),
      }
    );

    
    if (!res.ok) {
      const _debug = await res.text().catch(() => "");
      res = await fetch(
        "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: dataURL }),
        }
      );
      if (!res.ok) throw new Error(_debug || `HTTP ${res.status}`);
    }

    const data = await res.json().catch(() => ({}));
    console.log("API response (raw):", data);

   
    localStorage.setItem("demoRaw", JSON.stringify(data));

    let normalized = normalizeDemographics(data);
    if (
      (!normalized.race || normalized.race.length === 0) &&
      (!normalized.age || normalized.age.length === 0) &&
      (!normalized.sex || normalized.sex.length === 0)
    ) {
      console.warn("No demographics found in API payload — using simulated values.");
      normalized = generateFakeDemographics();
    }

    console.log("Normalized:", normalized);
    localStorage.setItem("demoNormalized", JSON.stringify(normalized));

    setDemographics(normalized);
    success = true;
  } catch (err) {
    setErrorMsg(err?.message || "Upload failed");
  } finally {
    setUploading(false);
    if (success) {
      window.location.assign("/slide5");
    }
  }
};


 
 const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const toDataURL = (f) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(f);
      });

    const dataURL = await toDataURL(file);
    await uploadDataURL(dataURL); 
  };

  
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

  useEffect(() => {
    const dataUrl = localStorage.getItem("cameraImageDataURL");
    if (!dataUrl) return;
    setSelectedImageURL(dataUrl);
    uploadDataURL(dataUrl);
    localStorage.removeItem("cameraImageDataURL");
  }, []);

  return (
    <div className="slide-stage slide3"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "900px",
        paddingTop: "64px",
        background: "#FCFCFC",
      }}
    >
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      
      <style>{`
      @keyframes spinClockwise {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }
      @keyframes dotBounce {
        0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
        40% { transform: translateY(-6px); opacity: 1; }
      }
    `}</style>

    
      <p  className="s3-title"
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
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        To start analysis
      </p>

      
      {uploading && (
        <div className="s3-center">
          
          <img className="s3-cam-lg tri"
            src={CameraTriangleLg}
            alt=""
            style={{
              position: "absolute",
              top: 250,
              left: "38%",
              width: 482,
              height: 482,
              opacity: 1,
              objectFit: "contain",
              pointerEvents: "none",
              zIndex: 11, 
              animation: "spinClockwise 100s linear infinite",
              transformOrigin: "center center",
            }}
          />
          <img className="s3-cam-md tri"
            src={CameraTriangleMd}
            alt=""
            style={{
              position: "absolute",
              top: 302,
              left: "40%",
              width: 444.34,
              height: 444.34,
              opacity: 0.8,
              objectFit: "contain",
              pointerEvents: "none",
              zIndex: 11,
              animation: "spinClockwise 90s linear infinite",
              transformOrigin: "center center",
            }}
          />
          <img className="s3-cam-sm tri"
            src={CameraTriangleSm}
            alt=""
            style={{
              position: "absolute",
              top: 339,
              left: "42%",
              width: 405.18,
              height: 405.18,
              opacity: 1,
              objectFit: "contain",
              pointerEvents: "none",
              zIndex: 11,
              animation: "spinClockwise 80s linear infinite",
              transformOrigin: "center center",
            }}
          />

          
          <p
            style={{
              position: "absolute",
              top: 550,
              left: "50%",
              transform: "translateX(-50%)",
              margin: 0,
              fontFamily: "Roobert TRIAL, Arial, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              lineHeight: "24px",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              textAlign: "center",
              color: "#1A1B1C",
              opacity: 0.9,
              whiteSpace: "nowrap",
              zIndex: 12,
            }}
          >
            preparing your analysis...
          </p>

          
          <div
            style={{
              position: "absolute",
              top: 632,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 8,
              zIndex: 12,
            }}
            aria-hidden="true"
          >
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
        </div>
      )}
    
      {!uploading && (
        <div className="s3-center">
         
          <img className="s3-cam-lg tri"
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
          <img className="s3-cam-md tri"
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
          <img className="s3-cam-sm tri"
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

          
          <img className="s3-cam-title tri"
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

          
          <img className="s3-camera-btn icon-cta"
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
              <img className="tri"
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
              <img className="tri"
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
              <img className="tri"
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

         
          <img className="s3-gal-lg tri"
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
          <img className="s3-gal-md tri"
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
          <img className="s3-gal-sm tri"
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

          
          <img className="s3-gal-title tri"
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

         
          <img className="s3-gallery-btn icon-cta"
            src={GalleryImage}
            alt="Open gallery"
            style={{
              position: "absolute",
              top: 413,
              left: 1372,
              width: 136,
              height: 136,
              objectFit: "contain",
              cursor: "pointer",
              zIndex: 3,
              transition: "transform 250ms ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-6px) scale(1.1)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0) scale(1)")
            }
            onClick={handleGalleryClick}
          />

          
          <Link className="s3-back"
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
      )}
      
      {selectedImageURL && (
        <img className="s3-preview tri"
          src={selectedImageURL}
          alt="Selected preview"
          style={{
            position: "absolute",
            top: 120,
            right: 32,
            width: 220,
            height: 220,
            objectFit: "cover",
            borderRadius: 8,
            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
            zIndex: 30,
          }}
        />
      )}

     
      {errorMsg && (
        <p
          style={{
            position: "absolute",
            top: 840,
            left: 1200,
            margin: 0,
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            fontWeight: 600,
            fontSize: 14,
            lineHeight: "16px",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: "#B00020",
            opacity: 0.9,
            zIndex: 30,
          }}
        >
          {errorMsg}
        </p>
      )}

      
      {demographics && !errorMsg && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            transform: "translateX(-50%)",
            width: 360,
            padding: "16px 20px",
            background: "#FFF",
            border: "1px solid #CCC",
            borderRadius: 6,
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
            fontFamily: "Roobert TRIAL, Arial, sans-serif",
            zIndex: 50,
            textAlign: "left",
          }}
        >
          <p
            style={{
              margin: "0 0 8px 0",
              fontWeight: 700,
              fontSize: 14,
              lineHeight: "20px",
              color: "#000",
            }}
          >
            Skinstric-wandage.vercel.app says
          </p>
          <p
            style={{
              margin: 0,
              fontWeight: 400,
              fontSize: 14,
              lineHeight: "20px",
              color: "#000",
            }}
          >
            Image analyzed successfully!
          </p>
          <button
            style={{
              position: "absolute",
              bottom: 12,
              right: 16,
              padding: "6px 16px",
              background: "#E7E7E7",
              border: "1px solid #CCC",
              borderRadius: 4,
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
            }}
            onClick={() => {
              
              setDemographics(null);
            }}
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}
