import Link from "next/link";

export const metadata = {
  title: "ಕನ್ನಡ Text to Speech | a.cmpny",
  description: "Convert text to natural AI voices in Kannada instantly.",
};

export default function KannadaPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#0d0d0d",
        padding: "1.5rem",
        color: "#fff",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
        ಕನ್ನಡ Text to Speech
      </h1>
      <p style={{ maxWidth: "600px", marginBottom: "1.5rem" }}>
        ನಿಮ್ಮ ವಾಕ್ಯಗಳನ್ನು ನೈಸರ್ಗಿಕ AI ಧ್ವನಿಯಲ್ಲಿ ತಕ್ಷಣ ಕೇಳಿ. a.cmpny Text to Speech
        ಸೇವೆ ಎಲ್ಲಾ ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲೂ ಉಚಿತವಾಗಿ ಲಭ್ಯ.
      </p>
      <Link
        href="/"
        style={{
          backgroundColor: "#1d4ed8",
          color: "#fff",
          padding: "0.5rem 1rem",
          borderRadius: "0.5rem",
          textDecoration: "none",
          transition: "background-color 0.3s ease",
        }}
      >
        Back to Main Page
      </Link>
    </main>
  );
}
