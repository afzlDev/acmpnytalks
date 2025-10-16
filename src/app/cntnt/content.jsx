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

  const MAX_LENGTH = 800; // Max text length limit
  const ENABLE_MAX_LENGTH = false; // Toggle when traffic grows

  const VOICES_CACHE_KEY = 'voices_cache';

  // Fetch voices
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
        if (!process.env.NEXT_PUBLIC_API_BASE) throw new Error("NEXT_PUBLIC_API_BASE is not set");

        const res = await fetch(url);
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Request failed with status ${res.status}`);
        }
        const data = await res.json();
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
            message: `🚫 Monthly quota reached. This project has used ${err.used?.toLocaleString?.() || err.used} of ${err.limit?.toLocaleString?.() || err.limit} 
            free characters for ${err.month}. Please wait until next month or support us to continue.`,
            options: { donate: true }
          });
          return;
        }
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Unknown error");
        }
        const blob = await res.blob();
        if (blob.size === 0) throw new Error("Empty audio file received");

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

  const handleDonate = () => setDonateModal(true);

  const handleNext = () => {
    const input = txtArea.trim();
    if (!input) return toast.error("⚠️ Please enter some text", { duration: 2000 });

    if (ENABLE_MAX_LENGTH && input.length > MAX_LENGTH) {
      return toast.error(`⚠️ Text too long! Limit is ${MAX_LENGTH} characters.`);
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
              ref={textareaRef}
              value={txtArea}
              onChange={(e) => { setTxt(e.target.value); if (audioUrl) { URL.revokeObjectURL(audioUrl); setAudioUrl(null); } }}
              placeholder="Type here in your language script..."
              className="txtArea"
            />
            <span className="tooltip">💡 Tip: Use your language’s script (e.g., हिंदी, മലയാളം, தமிழ்) for best results.</span>
            <div className="btn">
              <button type="button" className="btn1" onClick={handleNext}>
                Next
                <Image className="btnImg" src={double_arrow} alt="double_arrow" />
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="step2Main fade-in">
            <button className="backBtn1" onClick={() => setStep(1)}>
              <ArrowLeft size={18} /> Back
            </button>
            <h2 className="stepTitle">Select Voice & Language</h2>
            <div className="dropdownWrapper">
              <select className="dropdown" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                {models.length > 0 ? models.map((voice, idx) => (
                  <option key={idx} value={voice.shortName}>{voice.displayName} ({voice.locale})</option>
                )) : <option disabled>No voices found</option>}
              </select>
              <span className="help" role="button" tabIndex={0} aria-label="Voice selection help"
                onClick={() => setShowHelp(s => !s)} onKeyDown={onHelpKey}>?</span>
              {showHelp && (
                <div className="showHelp" role="dialog" aria-live="polite">
                  <strong>Choosing a voice</strong>
                  <div>
                    • Pick a voice whose locale matches your target language.<br />
                    • for example, use "Hindi" voices for hi IN text.<br />
                    • Voices marked "Neural" usually sound more natural.<br />
                    • Some voices support multiple languages.<br />
                    • If a voice fails to play, try another for the same locale.
                  </div>
                  <button style={{borderRadius:"5px", fontFamily:"ModelikaRegular,sans-serif", fontWeight:"10px"}} onClick={() => setShowHelp(false)}>Close</button>
                </div>
              )}
            </div>

            <div className="btn">
              {!audioUrl ? (
                <button className="btn1" onClick={() => debouncedSpeak(txtArea)} disabled={loading}>
                  {loading ? "⏳ Generating..." : "▶ Generate Audio"}
                </button>
              ) : (
                <div className="audio-controls">
                  <audio controls src={audioUrl}></audio>
                  <a href={audioUrl} download="tts_output.wav" className="btn1">
                    <Download /> Download
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {quotaModal.visible && (
          <div className="quotaModalBackdrop">
            <div className="quotaModalContent">
              <h2 className="quotaModalTitle" style={{color:"#fff"}}>Limit Reached</h2>
              <p className="quotaModalText">{quotaModal.message}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
                {quotaModal.options.watch_ad && <button onClick={handleWatchAd} className="quotaModalBtn">🎬 Watch a short ad</button>}
                <button onClick={handleDonate} className="quotaModalDonateBtn">💚 Support & Continue</button>
                <button onClick={() => setQuotaModal({ visible: false })} className="quotaModalCloseBtn">Close</button>
              </div>
              <p className="modalFooter" style={{ fontSize: 13, color: "#888", marginTop: 25 }}>Supporting helps keep this TTS free and online for everyone 🌍</p>
            </div>
          </div>
        )}

        {donateModal && (
          <div className="donateModalBackdrop">
            <div className="donateModalContent">
              <button className="donateModalCloseBtn" onClick={() => setDonateModal(false)}><X size={22} /></button>
              <h2>Support the Project 💚</h2>
              <p>This Text-to-Speech service runs on Azure and costs resources. Every donation helps keep it <strong>free and fast</strong> for everyone.</p>
              <a href="https://buymeacoffee.com/afzl" target="_blank" rel="noopener noreferrer" className="donateModalCoffeeBtn">Click To Donate</a>
              <Image src={qrDonate} alt="Donate QR" width={160} height={160} className="donateModalQR" />
              <p style={{ fontSize: 13, color: "#aaa" }}>Scan this QR to donate</p>
            </div>
          </div>
        )}

      </div>
      <Toaster toastOptions={{ style: { background: '#333', color: '#fff', fontSize: "14px", padding: "10px 16px", borderRadius: "8px", letterSpacing: "0.5px" } }} />
    </div>
  );
}
