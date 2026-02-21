// src/components/AutoDetect.js
import React, { useEffect, useRef, useState } from "react";

/**
 * AutoDetect Component:
 *  - Opens webcam
 *  - Captures frames every N ms
 *  - Sends to backend ML prediction route
 *  - Backend does EfficientNet prediction + saves to MongoDB
 */
export default function AutoDetect({
  classId = "",
  sendFrames = false,
  uploadIntervalMs = 2000,
  onPrediction = () => {}   // callback(label, confidence)
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [status, setStatus] = useState("idle"); // idle | ready | sending | error

  useEffect(() => {
    let intervalId = null;

    async function startCamera() {
      try {
        setStatus("starting");

        const constraints = {
          video: { width: 640, height: 480, facingMode: "user" },
          audio: false
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;

        setStatus("ready");

        // canvas used to grab frames
        if (canvasRef.current) {
          canvasRef.current.width = 320;
          canvasRef.current.height = 240;
        }

        // Start periodic uploads
        if (sendFrames) {
          intervalId = setInterval(captureAndUpload, uploadIntervalMs);
        }

      } catch (err) {
        console.error("Camera error:", err);
        setStatus("error");
      }
    }

    // ---------------------------------------------------------
    // Capture frame → convert to blob → send to backend
    // ---------------------------------------------------------
    async function captureAndUpload() {
      if (!videoRef.current || !canvasRef.current) return;

      try {
        setStatus("sending");

        const ctx = canvasRef.current.getContext("2d");
        ctx.drawImage(
          videoRef.current,
          0, 0,
          canvasRef.current.width,
          canvasRef.current.height
        );

        // Convert to JPEG
        const blob = await new Promise((resolve) =>
          canvasRef.current.toBlob(resolve, "image/jpeg", 0.7)
        );

        // Prepare upload form
        const form = new FormData();
        form.append("frame", blob, "frame.jpg");
        form.append("classId", classId);

        // === ML PREDICTION API ===
        const res = await fetch("http://localhost:8000/ml/predict-frame", {
          method: "POST",
          body: form
        });

        const data = await res.json();

        if (data && data.label) {
          // notify parent (LiveWindow.js)
          onPrediction(data.label, data.confidence);
        }

        setStatus("ready");

      } catch (err) {
        console.error("Frame upload error:", err);
        setStatus("error");
      }
    }

    startCamera();

    // Cleanup
    return () => {
      if (intervalId) clearInterval(intervalId);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [classId, sendFrames, uploadIntervalMs, onPrediction]);

  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>
        Your Camera (AI Detection Active)
      </div>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "100%",
          maxWidth: 720,
          borderRadius: 10,
          background: "#000"
        }}
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <div style={{ marginTop: 8, fontSize: 13, color: "#9ca3af" }}>
        Status:{" "}
        <span
          style={{
            color:
              status === "error"
                ? "#ef4444"
                : status === "sending"
                ? "#eab308"
                : "#34d399"
          }}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
