import Link from "next/link";

export const metadata = {
  title: "हिन्दी Text to Speech | a.cmpny",
  description: "Convert text to natural AI voices in Hindi instantly.",
};

export default function HindiPage() {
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
        हिन्दी Text to Speech
      </h1>
      <p style={{ maxWidth: "600px", marginBottom: "1.5rem" }}>
        अपने वाक्यों को प्राकृतिक AI आवाज़ में तुरंत सुनें। a.cmpny Text to Speech सेवा
        सभी भारतीय भाषाओं में मुफ्त उपलब्ध है।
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
