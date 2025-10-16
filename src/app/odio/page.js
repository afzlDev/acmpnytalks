import Link from "next/link";

export const metadata = {
  title: "ଓଡ଼ିଆ Text to Speech | a.cmpny",
  description: "Convert text to natural AI voices in Odia instantly.",
};

export default function OdiaPage() {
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
        ଓଡ଼ିଆ Text to Speech
      </h1>
      <p style={{ maxWidth: "600px", marginBottom: "1.5rem" }}>
        ଆପଣଙ୍କର ବାକ୍ୟଗୁଡ଼ିକୁ ପ୍ରାକୃତିକ AI ଧ୍ୱନିରେ ତତ୍କ୍ଷଣାତ୍ ଶୁଣନ୍ତୁ। a.cmpny Text to Speech
        ସମସ୍ତ ଭାରତୀୟ ଭାଷାରେ ମୁକ୍ତ ଉପଲବ୍ଧ।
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
