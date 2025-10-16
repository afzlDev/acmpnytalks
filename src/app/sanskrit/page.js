import Link from "next/link";

export const metadata = {
  title: "संस्कृत Text to Speech | a.cmpny",
  description: "Convert text to natural AI voices in Sanskrit instantly.",
};

export default function SanskritPage() {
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
        संस्कृत Text to Speech
      </h1>
      <p style={{ maxWidth: "600px", marginBottom: "1.5rem" }}>
        भवतः वाक्यानि स्वाभाविक AI स्वरेण तत्क्षणं शृण्वन्तु। a.cmpny Text to Speech
        सेवा सर्वेषु भारतीयभाषासु निःशुल्क उपलब्धा।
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
