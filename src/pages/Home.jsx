import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={page}>
      <Navbar />

      <section style={hero}>
        <h1 style={title}>Discover Cinematic Excellence</h1>

        <p style={desc}>
          Temukan film terbaik dari berbagai genre, jelajahi dunia hiburan,
          dan nikmati pengalaman sinematik yang tak terlupakan bersama CineVerse.
        </p>

        <Link to="/movies" style={btn}>🎬 Explore Movies</Link>
      </section>
    </div>
  );
}

export default Home;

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
  paddingTop: "70px", // pas sama tinggi navbar
  boxSizing: "border-box",
};

/* NAVBAR */
const nav = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "70px",

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  padding: "0 40px", // 🔥 kecil & aman
  backgroundColor: "#2b0000", // solid, nyatu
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
  gap: "40px", // 🔥 biar ga keluar layar
};

const link = {
  fontSize: "25px",
  color: "white",
  textDecoration: "none",
};

/* HERO */
const hero = {
  textAlign: "center",
  padding: "100px 20px 0",
  width: "100%",
};

const title = {
  fontSize: "52px",
  fontWeight: "800",
};

const desc = {
  fontSize: "20px",
  color: "#e0e0e0",
  marginTop: "20px",
  maxWidth: "800px",
  margin: "0 auto",
  lineHeight: "1.6",
};

const btn = {
  display: "inline-block",
  marginTop: "40px",
  padding: "14px 36px",
  backgroundColor: "#e50914",
  borderRadius: "12px",
  fontSize: "18px",
  fontWeight: "bold",
  color: "white",
  textDecoration: "none",
};