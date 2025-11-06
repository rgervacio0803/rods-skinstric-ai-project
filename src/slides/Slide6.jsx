import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AIAnalysis from "../assets/slide5/ai-analysis.png";
import DemographicsText from "../assets/slide6/Demographics-text.png";
import PredictedText from "../assets/slide6/predicted-text.png";
import LeftButtonIcon from "../assets/left-button.png";
import RightButtonIcon from "../assets/right-button.png";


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

function Ring({ size = 380, stroke = 18, percent = 0 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const dash = (clamped / 100) * c;
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(26,27,28,0.15)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(26,27,28,0.45)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        style={{
          fontFamily: "Roobert TRIAL, Arial, sans-serif",
          fontSize: 72,
          fontWeight: 500,
          fill: "rgba(26,27,28,0.7)",
        }}
      >
        {Math.round(percent)}%
      </text>
    </svg>
  );
}


export default function Slide6() {
  const [vals, setVals] = useState({ race: [], age: [], sex: [] });
  const [selectedRace, setSelectedRace] = useState(null);
  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedSex, setSelectedSex] = useState(null);
  const [hoverProceed, setHoverProceed] = useState(false);
  const [enterProceedBtn, setEnterProceedBtn] = useState(false);
  const [activeCategory, setActiveCategory] = useState("race");

  
  useEffect(() => {
    if (!selectedRace && vals.race?.length) setSelectedRace(vals.race[0]);
    if (!selectedAge && vals.age?.length) setSelectedAge(vals.age[0]);
    if (!selectedSex && vals.sex?.length) setSelectedSex(vals.sex[0]);
  }, [vals, selectedRace, selectedAge, selectedSex]);

 
  useEffect(() => setEnterProceedBtn(true), []);

  
  useEffect(() => {
    try {
      const savedNorm = localStorage.getItem("demoNormalized");
      if (savedNorm) {
        setVals(JSON.parse(savedNorm));
        return;
      }
      const savedRaw = localStorage.getItem("demoRaw");
      if (savedRaw) {
        setVals(normalizeDemographics(JSON.parse(savedRaw)));
        return;
      }
      console.warn("Slide6: no demo results in localStorage.");
    } catch (e) {
      console.error("Slide6: failed to load/normalize results:", e);
    }
  }, []);

  
  const topOf = (cat) =>
    cat === "race"
      ? selectedRace || vals.race?.[0]
      : cat === "age"
      ? selectedAge || vals.age?.[0]
      : selectedSex || vals.sex?.[0];

  const listFor = (cat) => vals[cat] || [];

  
  return (
    <div
      className="slide6-container"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "1200px",
        background: "#FCFCFC",
        overflow: "hidden",
      }}
    >
      
      <img
        src={AIAnalysis}
        alt="AI Analysis"
        style={{
          position: "absolute",
          top: 30,
          left: 52,
          width: 100,
          height: 24,
          objectFit: "contain",
          opacity: 1,
          zIndex: 5,
        }}
      />
      <img
        src={DemographicsText}
        alt="Demographics"
        style={{
          position: "absolute",
          top: 60,
          left: 60,
          width: 505,
          height: 64,
          objectFit: "contain",
          opacity: 1,
          zIndex: 5,
        }}
      />
      <img
        src={PredictedText}
        alt="Predicted"
        style={{
          position: "absolute",
          top: 130,
          left: 52,
          width: 227,
          height: 24,
          objectFit: "contain",
          opacity: 1,
          zIndex: 5,
        }}
      />

      
      <div className="s6-viewport">
        
        <div className="s6-canvas">
          
          <div
            onClick={() => setActiveCategory("race")}
            style={{
              position: "absolute",
              top: 303,
              left: 32,
              width: 223,
              height: 141,
              zIndex: 20,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: activeCategory === "race" ? "#1a1b1c" : "#e1e1e2",
                border: "2px solid #D0D0D0",
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 110,
                left: 16,
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: activeCategory === "race" ? "#FCFCFC" : "#1A1B1C",
              }}
            >
              Race
            </div>
            {(selectedRace || vals.race?.[0]) && (
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 16,
                  right: 16,
                  fontFamily: "Roobert TRIAL, Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  lineHeight: "24px",
                  color: activeCategory === "race" ? "#FCFCFC" : "#1A1B1C",
                  textTransform: "capitalize",
                }}
              >
                {(selectedRace || vals.race[0]).label}
              </div>
            )}
          </div>

         
          <div
            onClick={() => setActiveCategory("age")}
            style={{
              position: "absolute",
              top: 449,
              left: 32,
              width: 223,
              height: 141,
              zIndex: 20,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: activeCategory === "age" ? "#1a1b1c" : "#e1e1e2",
                border: "2px solid #D0D0D0",
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 110,
                left: 16,
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: activeCategory === "age" ? "#FCFCFC" : "#1A1B1C",
              }}
            >
              Age
            </div>
            {vals.age?.[0] && (
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 16,
                  right: 16,
                  fontFamily: "Roobert TRIAL, Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  lineHeight: "24px",
                  color: activeCategory === "age" ? "#FCFCFC" : "#1A1B1C",
                  textTransform: "capitalize",
                }}
              >
                {vals.age[0].label}
              </div>
            )}
          </div>

         
          <div
            onClick={() => setActiveCategory("sex")}
            style={{
              position: "absolute",
              top: 595,
              left: 32,
              width: 223,
              height: 141,
              zIndex: 20,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: activeCategory === "sex" ? "#1a1b1c" : "#f3f3f4",
                border: "2px solid #D0D0D0",
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 110,
                left: 16,
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: activeCategory === "sex" ? "#FCFCFC" : "#1A1B1C",
              }}
            >
              Sex
            </div>
            {vals.sex?.[0] && (
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 16,
                  right: 16,
                  fontFamily: "Roobert TRIAL, Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  lineHeight: "24px",
                  color: activeCategory === "sex" ? "#FCFCFC" : "#1A1B1C",
                  textTransform: "capitalize",
                }}
              >
                {vals.sex[0].label}
              </div>
            )}
          </div>

         
          <div
            style={{
              position: "absolute",
              top: 304,
              left: 256,
              width: 1568,
              height: 744,
              backgroundColor: "#f3f3f4",
              border: "2px solid #C0C0C0",
              borderRadius: "12px",
              zIndex: 0,
            }}
          >
            
            {(() => {
              const top = topOf(activeCategory);
              return top ? (
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    left: 16,
                    fontFamily: "Roobert TRIAL, Arial, sans-serif",
                    fontWeight: 400,
                    fontSize: 50,
                    lineHeight: "40px",
                    letterSpacing: "-0.05em",
                    color: "#1A1B1C",
                    whiteSpace: "nowrap",
                    textTransform: "capitalize",
                  }}
                >
                  {top.label}
                </div>
              ) : null;
            })()}

           
            {(() => {
              const item = topOf(activeCategory) || { score: 0 };
              const pct = (Number(item.score) || 0) * 100;
              return (
                <div
                  style={{
                    position: "absolute",
                    right: 48,
                    bottom: 48,
                    width: 380,
                    height: 380,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ring size={380} stroke={18} percent={pct} />
                </div>
              );
            })()}
          </div>

         
          <div
            style={{
              position: "absolute",
              top: 304,
              left: 1840,
              width: 548,
              height: 544,
              backgroundColor: "#f3f3f4",
              border: "2px solid #A0A4AB",
              borderRadius: "8px",
              boxSizing: "border-box",
              padding: "16px",
              zIndex: 2,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 16,
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 500,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: "#1A1B1C",
                opacity: 0.8,
              }}
            >
              {activeCategory}
            </div>
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 16,
                width: 126,
                textAlign: "right",
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 500,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color: "#1A1B1C",
                opacity: 0.8,
                whiteSpace: "nowrap",
              }}
            >
              A.I. Confidence
            </div>

            <div
              style={{
                marginTop: 50,
                overflowY: "auto",
                height: "calc(100% - 60px)",
                paddingRight: 8,
              }}
            >
              {listFor(activeCategory).length ? (
                listFor(activeCategory).map((item, i) => {
                  const isTop = i === 0;
                  const isSelected =
                    activeCategory === "race"
                      ? selectedRace?.label === item.label
                      : activeCategory === "age"
                      ? selectedAge?.label === item.label
                      : selectedSex?.label === item.label;

                  return (
                    <div
                      key={`${activeCategory}-${i}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px 6px",
                        borderBottom: "1px solid rgba(0,0,0,0.06)",
                        fontSize: 16,
                        background: isSelected ? "#1a1b1c" : "transparent",
                        borderRadius: 6,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <button
                          type="button"
                          aria-label={`Select ${item.label}`}
                          onClick={() => {
                            if (activeCategory === "race")
                              setSelectedRace(item);
                            else if (activeCategory === "age")
                              setSelectedAge(item);
                            else setSelectedSex(item);
                          }}
                          style={{
                            width: 14,
                            height: 14,
                            transform: "rotate(45deg)",
                            border: `2px solid ${
                              isSelected ? "#FCFCFC" : "#1A1B1C"
                            }`,
                            background: isSelected ? "#FCFCFC" : "transparent",
                            cursor: "pointer",
                            outline: "none",
                          }}
                        />
                        <span
                          style={{
                            opacity: 0.9,
                            fontWeight: isTop ? 700 : 400,
                            color: isSelected
                              ? "#FCFCFC"
                              : "rgba(26,27,28,0.55)",
                            textTransform: "capitalize",
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontWeight: isTop ? 700 : 600,
                          color: isSelected
                            ? "#FCFCFC"
                            : "rgba(26,27,28,0.55)",
                        }}
                      >
                        {(Number(item.score) * 100).toFixed(2)}%
                      </span>
                    </div>
                  );
                })
              ) : (
                <div style={{ opacity: 0.6, fontSize: 14 }}>No predictions.</div>
              )}
            </div>
          </div>

         
          <div
            style={{
              position: "absolute",
              top: 1080,
              left: 32,
              right: 92,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
           
            <Link
              to="/slide5"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                textDecoration: "none",
                cursor: "pointer",
              }}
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
                  style={{ width: 44, height: 44, objectFit: "contain" }}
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
            </Link>

          
            <p
              style={{
                margin: 0,
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 400,
                fontSize: 16,
                lineHeight: "24px",
                letterSpacing: "-0.02em",
                color: "#A0A4AB",
                whiteSpace: "nowrap",
              }}
            >
              If A.I. estimate is wrong, select the correct one.
            </p>

           
            <Link
              to="/slide1"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                textDecoration: "none",
                cursor: "pointer",
              }}
              onMouseEnter={() => setHoverProceed(true)}
              onMouseLeave={() => setHoverProceed(false)}
              onFocus={() => setHoverProceed(true)}
              onBlur={() => setHoverProceed(false)}
              aria-label="Home"
            >
              <span
                style={{
                  fontFamily: "Roobert TRIAL, Arial, sans-serif",
                  fontWeight: 600,
                  fontSize: 16,
                  lineHeight: "16px",
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                  color: "#1A1B1C",
                  opacity: 0.7,
                  whiteSpace: "nowrap",
                  userSelect: "none",
                }}
              >
                Home
              </span>
              <div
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
                }}
              >
                <img
                  src={RightButtonIcon}
                  alt="Home"
                  style={{ width: 44, height: 44, objectFit: "contain" }}
                />
              </div>
            </Link>
          </div>
        </div>

       
        <div className="s6-stack">
         
          <div className="s6-row">
            <div
              className={`s6-mini ${activeCategory === "race" ? "dark" : ""}`}
              onClick={() => setActiveCategory("race")}
            >
              <div className="value">{topOf("race")?.label || "—"}</div>
              <label>Race</label>
            </div>
            <div
              className={`s6-mini ${activeCategory === "age" ? "dark" : ""}`}
              onClick={() => setActiveCategory("age")}
            >
              <div className="value">{topOf("age")?.label || "—"}</div>
              <label>Age</label>
            </div>
            <div
              className={`s6-mini ${activeCategory === "sex" ? "dark" : ""}`}
              onClick={() => setActiveCategory("sex")}
            >
              <div className="value">{topOf("sex")?.label || "—"}</div>
              <label>Sex</label>
            </div>
          </div>

         
          <div className="s6-card" style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: "Roobert TRIAL, Arial, sans-serif",
                fontWeight: 400,
                fontSize: 28,
                letterSpacing: "-0.04em",
                color: "#1A1B1C",
                textTransform: "capitalize",
                marginBottom: 12,
              }}
            >
              {topOf(activeCategory)?.label || "—"}
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Ring
                size={300}
                stroke={16}
                percent={((Number(topOf(activeCategory)?.score) || 0) * 100)}
              />
            </div>
          </div>

          
          <div className="s6-preds-card">
            <div className="s6-preds-head">
              <div>{activeCategory}</div>
              <div>A.I. Confidence</div>
            </div>
            <div className="s6-preds-list">
              {listFor(activeCategory).length ? (
                listFor(activeCategory).map((item, i) => {
                  const isTop = i === 0;
                  const isSel =
                    activeCategory === "race"
                      ? selectedRace?.label === item.label
                      : activeCategory === "age"
                      ? selectedAge?.label === item.label
                      : selectedSex?.label === item.label;
                  return (
                    <div
                      key={`m-${activeCategory}-${i}`}
                      className={`s6-preds-item ${isSel ? "sel" : ""}`}
                    >
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <button
                          type="button"
                          aria-label={`Select ${item.label}`}
                          onClick={() => {
                            if (activeCategory === "race") setSelectedRace(item);
                            else if (activeCategory === "age") setSelectedAge(item);
                            else setSelectedSex(item);
                          }}
                          style={{
                            width: 14,
                            height: 14,
                            transform: "rotate(45deg)",
                            border: `2px solid ${isSel ? "#FCFCFC" : "#1A1B1C"}`,
                            background: isSel ? "#FCFCFC" : "transparent",
                            cursor: "pointer",
                            outline: "none",
                          }}
                        />
                        <span
                          style={{
                            fontWeight: isTop ? 700 : 400,
                            opacity: 0.9,
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                      <span style={{ fontWeight: isTop ? 700 : 600 }}>
                        {(Number(item.score) * 100).toFixed(2)}%
                      </span>
                    </div>
                  );
                })
              ) : (
                <div style={{ opacity: 0.6, fontSize: 14 }}>No predictions.</div>
              )}
            </div>
          </div>

         
          <div className="s6-btm">
            <Link
              to="/slide5"
              style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}
            >
              <img src={LeftButtonIcon} alt="Back" style={{ width: 36, height: 36 }} />
              <span style={{ fontWeight: 600, opacity: 0.7, textTransform: "uppercase" }}>Back</span>
            </Link>
            <span style={{ color: "#A0A4AB", fontSize: 14 }}>
              If A.I. estimate is wrong, select the correct one.
            </span>
            <Link
              to="/slide1"
              style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}
            >
              <span style={{ fontWeight: 600, opacity: 0.7, textTransform: "uppercase" }}>Home</span>
              <img src={RightButtonIcon} alt="Home" style={{ width: 36, height: 36 }} />
            </Link>
          </div>
        </div>
      </div>
     
    </div>
  );
}
