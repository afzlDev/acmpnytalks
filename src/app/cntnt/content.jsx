'use client';

import './content.css';
import double_arrow from '../../../public/icons/double_arrow.png';
import { ArrowLeft, Download, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useRef, useCallback } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import qrDonate from '../../../public/qrDonate.png';

export default function Content() {
  const [txtArea, setTxt] = useState('');
  const [step, setStep] = useState(1);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [quotaModal, setQuotaModal] = useState({ visible: false, message: "", options: {} });
  const [donateModal, setDonateModal] = useState(false);

  const containerRef = useRef(null);
  const textareaRef = useRef(null);
  const MAX_LENGTH = 800;

  // Cache voices in localStorage
  const VOICES_CACHE_KEY = 'voices_cache';
  useEffect(() => {
    const fetchModels = async () => {
      const cachedVoices = localStorage.getItem(VOICES_CACHE_KEY);
      if (cachedVoices) {
        const parsed = JSON.parse(cachedVoices);
        if (parsed?.voices?.length > 0) {
          setModels(parsed.voices);
          setSelectedModel(parsed.voices[0].shortName);
          return;
        }
      }

      try {
        setLoading(true);
        const url = `${process.env.NEXT_PUBLIC_API_BASE}/api/models`;
        console.log("Fetching models from:", url);
        if (!process.env.NEXT_PUBLIC_API_BASE) {
          throw new Error("NEXT_PUBLIC_API_BASE is not set");
        }
        const res = await fetch(url);
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          console.error("Fetch error:", res.status, errData);
          throw new Error(errData.error || `Request failed with status ${res.status}`);
        }
        const data = await res.json();
        console.log("Voices data:", data);
        if (data.voices?.length > 0) {
          setModels(data.voices);
          setSelectedModel(data.voices[0].shortName);
          localStorage.setItem(VOICES_CACHE_KEY, JSON.stringify(data));
        } else {
          throw new Error("No voices returned from API");
        }
      } catch (err) {
        console.error("Failed to fetch voices:", err);
        toast.error(`⚠️ Failed to fetch voices: ${err.message}`, { duration: 3000 });
      } finally {
        setLoading(false);
      }
    };
    fetchModels();
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

const debouncedSpeak = useCallback(
  debounce(async (text) => {
    if (!text) {
      toast.error("⚠️ Please enter some text");
      return;
    }
    try {
      setLoading(true);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/tts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice: selectedModel }),
      });
      if (res.status === 429) {
        const err = await res.json().catch(() => ({}));
        setQuotaModal({ visible: true, message: err.message || "Rate limit reached.", options: err.options || {} });
        return;
      }
      if (res.status === 403) {
        const err = await res.json().catch(() => ({}));
        setQuotaModal({
          visible: true,
          message: `🚫 Monthly quota reached. This project has used ${err.used?.toLocaleString?.() || err.used} of ${err.limit?.toLocaleString?.() || err.limit} free characters for ${err.month}. Please wait until next month or support us to continue.`,
          options: { donate: true }
        });
        return;
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Unknown error");
      }
      const blob = await res.blob();
      console.log("Blob received - size:", blob.size, "type:", blob.type);
      if (blob.size === 0) {
        throw new Error("Empty audio file received");
      }
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      toast.success("✅ Audio generated!", { duration: 2000 });
    } catch (err) {
      console.error("Speak error:", err);
      toast.error(`⚠️ Speech failed: ${err.message}`, { duration: 3000 });
    } finally {
      setLoading(false);
    }
  }, 1000),
  [audioUrl, selectedModel]
);

  async function handleWatchAd() {
    try {
      setLoading(true);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/watch_ad`, { method: "POST" });
      const data = await res.json();
      if (data.granted) {
        toast.success(`Thanks — you earned ${data.granted} extra request(s). Retrying...`);
        setQuotaModal({ visible: false });
        await debouncedSpeak(txtArea);
      } else {
        toast.error("Ad failed to grant credit.");
      }
    } catch (e) {
      toast.error("Ad action failed.");
    } finally {
      setLoading(false);
    }
  }

  const handleDonate = () => {
    setDonateModal(true);
  };

  const handleNext = () => {
    const input = txtArea.trim();
    if (!input) {
      toast.error("⚠️ Please enter some text", { duration: 2000 });
      return;
    }
    if (input.length > MAX_LENGTH) {
      toast.error(`⚠️ Text too long! Limit is ${MAX_LENGTH} characters.`);
      return;
    }
    setStep(2);
  };

  const onHelpKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setShowHelp(s => !s);
    }
  };

  return (
    <div ref={containerRef} className="mainCntnt">
      <div className="cntnt fade-in">
        {step === 1 && (
          <>
            <textarea
              maxLength={MAX_LENGTH}
              ref={textareaRef}
              value={txtArea}
              onChange={(e) => {
                setTxt(e.target.value);
                if (audioUrl) { URL.revokeObjectURL(audioUrl); setAudioUrl(null); }
              }}
              placeholder="Type here in your language script..."
              className="txtArea"
            />
            <span className="tooltip">💡 Tip: Use your language’s script (e.g., हिंदी, മലയാളം, தமிழ்) for best results.</span>
            <div className="btn">
              <button className="btn1" onClick={handleNext}>
                Next
                <Image className="btnImg" src={double_arrow} alt="double_arrow" />
              </button>
            </div>
          </>
        )}
        {step === 2 && (
          <div className="step2Main fade-in">
            <button className="backBtn" onClick={() => setStep(1)}>
              <ArrowLeft size={18} /> Back
            </button>
            <h2 className="stepTitle">Select Voice & Language</h2>
            <div className="dropdownWrapper" style={{ position: "relative", display: "flex", alignItems: "center", marginTop: "20px" }}>
              <select className="dropdown" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                {models.length > 0 ? (
                  models.map((voice, idx) => (
                    <option key={idx} value={voice.shortName}>
                      {voice.displayName} ({voice.locale})
                    </option>
                  ))
                ) : (
                  <option disabled>No voices found</option>
                )}
              </select>
              <span className="help" role="button" tabIndex={0} aria-label="Voice selection help"
                onClick={() => setShowHelp(s => !s)} onKeyDown={onHelpKey}
                style={{ cursor: "pointer", marginLeft: 8, userSelect: "none", fontWeight: 700, color: "#FFF" }}>
                ?
              </span>
              {showHelp && (
                <div role="dialog" aria-live="polite" className="showHelp" style={{
                  position: "absolute", top: "0", left: 0, zIndex: 40, width: 400, lineHeight: "1.4",
                  padding: 12, background: "#111", color: "#fff", borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.25)", fontSize: 15
                }}>
                  <strong style={{ display: "block", marginBottom: 8 }}>Choosing a voice</strong>
                  <div style={{ maxHeight: 250, overflowY: "auto", paddingRight: 6, lineHeight: "1.8", fontFamily: "ModalikaRegular, sans-serif" }}>
                    • Pick a voice whose locale matches your target language.(for eg: In ml for Indian Malayalam, In ba for Indian Bangla)<br />
                    • If a voice fails to play, try another for the same locale.
                  </div>
                  <div style={{ marginTop: 10, textAlign: "right" }}>
                    <button onClick={() => setShowHelp(false)} style={{
                      background: "#fff", color: "#111", padding: "6px 10px", borderRadius: 6, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12
                    }}>
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="btn" style={{ marginTop: "25px" }}>
              {!audioUrl ? (
                <button className="btn1" onClick={() => debouncedSpeak(txtArea)} disabled={loading}>
                  {loading ? "⏳ Generating..." : "▶ Generate Audio"}
                </button>
              ) : (
                <div className="audio-controls">
                  <audio style={{ display: "flex", marginTop: "60px" }} controls src={audioUrl}></audio>
                  <a href={audioUrl} download="tts_output.wav" className="btn1" style={{
                    margin: "20px", display: "flex", alignItems: "center", gap: "6px",
                    textDecoration: "none", fontWeight: "800"
                  }}>
                    <Download /> Download
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
        {quotaModal.visible && (
          <div className="quotaModalBackdrop" style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            backdropFilter: "blur(4px)",
            animation: "fadeIn 0.3s ease-in-out",
            willChange: "opacity"
          }}>
            <div style={{
              background: "linear-gradient(145deg, #181818, #1e1e1e)",
              padding: "40px 35px",
              width: "420px",
              borderRadius: "20px",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6)",
              textAlign: "center",
              color: "#fff",
              position: "relative",
              animation: "scaleUp 0.25s ease-in-out"
            }}>
              <h2 style={{
                marginBottom: "12px",
                fontSize: "1.6rem",
                fontWeight: 700,
                background: "linear-gradient(90deg, #00ff99, #00ccff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "ModalikaBold, sans-serif"
              }}>
                Limit Reached
              </h2>
              <p style={{ color: "#ccc", fontSize: "15px", lineHeight: "1.6", marginBottom: "30px" }}>
                {quotaModal.message || "You've reached your free usage limit for this period. Please wait or support to continue."}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
                {quotaModal.options.watch_ad && (
                  <button onClick={handleWatchAd} className="btn1" style={{
                    background: "linear-gradient(90deg, #3a3a3a, #2a2a2a)",
                    color: "#fff",
                    border: "1px solid #555",
                    padding: "10px 20px",
                    borderRadius: "10px",
                    width: "80%",
                    transition: "all 0.2s ease"
                  }}>
                    🎬 Watch a short ad (Free tries)
                  </button>
                )}
                <button onClick={handleDonate} className="btn1" style={{
                  background: "#83ff7ac8",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  width: "80%",
                  transition: "all 0.3s ease",
                  fontFamily: "ModalikaBold, sans-serif",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  &#x1F9E1; Support & Continue
                </button>
                <button onClick={() => setQuotaModal({ visible: false })} style={{
                  background: "transparent",
                  border: "none",
                  color: "#aaa",
                  marginTop: "10px",
                  cursor: "pointer",
                  fontSize: "14px",
                  textDecoration: "underline"
                }}>
                  Close
                </button>
              </div>
              <p style={{ fontSize: "13px", color: "#888", marginTop: "25px" }}>
                Supporting helps keep this TTS free and online for everyone 🌍
              </p>
            </div>
            <style jsx>{`
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              @keyframes scaleUp {
                from { transform: scale(0.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
              }
            `}</style>
          </div>
        )}
        {donateModal && (
          <div style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3000
          }}>
            <div style={{
              background: "#111", padding: "40px 30px", width: 420, borderRadius: 16,
              color: "#fff", textAlign: "center", position: "relative",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
            }}>
              <button onClick={() => setDonateModal(false)} style={{
                position: "absolute", top: 15, right: 15, background: "none",
                border: "none", color: "#aaa", cursor: "pointer"
              }}>
                <X size={22} />
              </button>
              <h2 style={{ marginBottom: 20 }}>Support the Project 💚</h2>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "#ccc" }}>
                This Text-to-Speech service runs on Azure and costs resources.  
                Every donation helps keep it <strong>free and fast</strong> for everyone.
              </p>
              <div style={{ marginTop: 30 }}>
                <a href="https://buymeacoffee.com/afzl" target="_blank" rel="noopener noreferrer"
                  className="btn1" style={{
                    background: "#ffdd00", color: "#111", textDecoration: "none",
                    fontWeight: 700, padding: "12px 24px", borderRadius: 8, display: "inline-block"
                  }}>
                  ☕ Buy me a coffee
                </a>
              </div>
              <div style={{ marginTop: 25 }}>
                <Image src={qrDonate} alt="Donate QR" width={160} height={160}
                  style={{
                    margin: "auto", borderRadius: 12, boxShadow: "0 4px 15px rgba(255,255,255,0.1)"
                  }} />
                <p style={{ fontSize: 13, marginTop: 10, color: "#aaa" }}>Scan this QR to donate</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <Toaster toastOptions={{
        style: {
          background: '#333', color: '#fff', fontSize: "14px",
          padding: "10px 16px", borderRadius: "8px", letterSpacing: "0.5px"
        }
      }} />
    </div>
  );
}