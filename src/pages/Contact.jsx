import { Link } from "react-router-dom";

function Contact() {
  return (
    <div style={page}>
      <Navbar />

      <div style={content}>
        <h1 style={title}>Contact</h1>

        <div style={card}>
          <p style={label}>Email</p>
          <p style={value}>yosioncantik@email.com</p>
        </div>

        <Link to="/" style={btn}>← Back Home</Link>
      </div>
    </div>
  );
}

export default Contact;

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
  paddingTop: "80px", // aman dari navbar
};

const content = {
  maxWidth: "700px",
  margin: "0 auto",
  textAlign: "center",
};

const title = {
  fontSize: "45px",
  fontWeight: "800",
  marginBottom: "30px",
};

/* CARD CONTACT */
const card = {
  backgroundColor: "#1f1f1f",
  padding: "25px",
  borderRadius: "14px",
  marginBottom: "30px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
};

const label = {
  fontSize: "30px",
  color: "#aaa",
  marginBottom: "6px",
};

const value = {
  fontSize: "25px",
  fontWeight: "600",
};

/* BUTTON */
const btn = {
  display: "inline-block",
  padding: "10px 22px",
  backgroundColor: "#e50914",
  fontSize: "22px",
  borderRadius: "10px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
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