import { Link } from "react-router-dom";

function About() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1 style={title}>About CineVerse</h1>

        <p style={text}>
          CineVerse adalah platform sederhana yang dirancang untuk membantu
          pengguna menemukan dan menjelajahi berbagai film dari berbagai genre.
          Aplikasi ini dibangun menggunakan React dan React Router untuk
          memberikan pengalaman navigasi yang cepat dan interaktif.
        </p>

        <p style={text}>
          Melalui CineVerse, pengguna dapat melihat daftar film, mengeksplorasi
          detail film, serta memahami bagaimana routing dinamis bekerja dalam
          pengembangan web modern.
        </p>

        <Link to="/" style={btn}>← Back Home</Link>
      </div>
    </div>
  );
}

export default About;

/* ================= NAVBAR ================= */

function Navbar() {
  return (
    <nav style={nav}>
      <h2 style={logo}>🎬 CineVerse</h2>

      <div style={navLinks}>
        <Link to="/about" style={link}>About</Link>
        <Link to="/contact" style={link}>Contact</Link>
      </div>
    </nav>
  );
}

/* ================= STYLE ================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(to right, #000000, #7a0000)",
  color: "white",
  paddingTop: "80px", // biar tidak ketiban navbar
};

const content = {
  maxWidth: "800px",
  margin: "0 auto",
  textAlign: "center",
};

const title = {
  fontSize: "42px",
  fontWeight: "800",
  marginBottom: "30px",
};

const text = {
  fontSize: "18px",
  color: "#ddd",
  marginBottom: "20px",
  lineHeight: "1.6",
};

/* NAVBAR STYLE (SAMA DENGAN MOVIES) */
const nav = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "70px",

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  padding: "0 32px",
  backgroundColor: "#2b0000",
  boxShadow: "0 3px 8px rgba(0,0,0,0.5)",
  zIndex: 1000,
  boxSizing: "border-box",
};

const logo = {
  fontSize: "24px",
  fontWeight: "700",
};

const navLinks = {
  display: "flex",
  gap: "40px",
};

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "25px",
  whiteSpace: "nowrap",
};

/* BUTTON */
const btn = {
  marginTop: "30px",
  display: "inline-block",
  padding: "10px 22px",
  backgroundColor: "#e50914",
  borderRadius: "10px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
};