export default function Home() {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        padding: "24px",
        boxSizing: "border-box",
        backgroundColor: "#09090b",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          color: "#eab308",
          fontSize: "clamp(2rem, 6vw, 4rem)",
          lineHeight: 1.2,
        }}
      >
        HariTheKing Store - Connected
      </h1>
      <a
        href="https://t.me/Shanofficial_671"
        target="_blank"
        rel="noreferrer"
        role="button"
        style={{
          display: "inline-block",
          padding: "12px 24px",
          borderRadius: "8px",
          backgroundColor: "#eab308",
          color: "#09090b",
          fontSize: "16px",
          fontWeight: 700,
          textDecoration: "none",
          cursor: "pointer",
        }}
      >
        Order on Telegram
      </a>
    </main>
  );
}
