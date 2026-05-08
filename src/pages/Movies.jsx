import { Link } from "react-router-dom";

const movies = [
  { id: 1, title: "Avengers", genre: "Action" },
  { id: 2, title: "Naruto Movie", genre: "Anime" },
  { id: 3, title: "Spiderman", genre: "Superhero" },
  { id: 4, title: "Inception", genre: "Sci-Fi" },
  { id: 5, title: "Interstellar", genre: "Sci-Fi" },
  { id: 6, title: "Joker", genre: "Drama" },
  { id: 7, title: "Titanic", genre: "Romance" },
  { id: 8, title: "The Batman", genre: "Action" },
  { id: 9, title: "Frozen", genre: "Animation" },
  { id: 10, title: "Fast & Furious", genre: "Action" },
];

function Movies() {
  return (
    <div style={page}>
      <Navbar />

      <h1 style={title}>🎥 Movie Collection</h1>

      <div style={container}>
        {movies.map((movie) => (
          <div key={movie.id} style={card}>
            <h3>{movie.title}</h3>
            <p style={{ opacity: 0.8 }}>{movie.genre}</p>

            <Link to={`/movies/${movie.id}`} style={btn}>
              Detail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;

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
  paddingTop: "80px", // tinggi navbar + jarak aman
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

/* TITLE */
const title = {
  textAlign: "center",
  marginBottom: "35px",
  fontSize: "42px",
  fontWeight: "800",
};

/* MOVIE GRID */
const container = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "25px",
  paddingBottom: "40px",
};

const card = {
  backgroundColor: "#1f1f1f",
  padding: "22px",
  borderRadius: "14px",
  fontSize: "22px",
  width: "230px",
  textAlign: "center",
  boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
};

const btn = {
  display: "inline-block",
  marginTop: "14px",
  padding: "8px 18px",
  backgroundColor: "#e50914",
  fontSize: "22px",
  borderRadius: "8px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
};