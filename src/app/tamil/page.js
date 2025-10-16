import Link from "next/link";

export const metadata = {
  title: "தமிழ் Text to Speech | a.cmpny",
  description: "Convert text to natural AI voices in Tamil instantly.",
};

export default function TamilPage() {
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
        தமிழ் Text to Speech
      </h1>
      <p style={{ maxWidth: "600px", marginBottom: "1.5rem" }}>
        உங்கள் உரைகளை இயற்கையான AI குரலில் உடனடியாக கேளுங்கள். a.cmpny Text to Speech
        சேவை அனைத்து இந்திய மொழிகளிலும் இலவசமாக கிடைக்கும்.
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
