import { useParams, Link } from "react-router-dom";

/* ================= DATA ================= */

const movies = [
  {
    id: 1,
    title: "Avengers",
    genre: "Action",
    year: 2012,
    duration: "143 min",
    rating: "8.0 / 10",
    description:
      "Earth's mightiest heroes must unite to stop a global threat that could destroy humanity.",
    badge: "Popular",
  },
  {
    id: 2,
    title: "Naruto Movie",
    genre: "Anime",
    year: 2010,
    duration: "95 min",
    rating: "7.5 / 10",
    description:
      "Naruto and his friends face a dangerous mission that will test their bonds and strength.",
    badge: "Anime",
  },
  {
    id: 3,
    title: "Spiderman",
    genre: "Superhero",
    year: 2019,
    duration: "129 min",
    rating: "7.4 / 10",
    description:
      "Peter Parker struggles to balance his life as a hero while facing new threats.",
    badge: "Marvel",
  },
  {
    id: 4,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    duration: "148 min",
    rating: "8.8 / 10",
    description:
      "A skilled thief enters people's dreams to steal secrets from their subconscious.",
    badge: "Mind-Bending",
  },
  {
    id: 5,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    duration: "169 min",
    rating: "8.6 / 10",
    description:
      "A team of explorers travel through a wormhole in space to ensure humanity’s survival.",
    badge: "Epic",
  },
  {
    id: 6,
    title: "Joker",
    genre: "Drama",
    year: 2019,
    duration: "122 min",
    rating: "8.4 / 10",
    description:
      "A failed comedian descends into madness and becomes Gotham’s most feared villain.",
    badge: "Dark",
  },
  {
    id: 7,
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    duration: "195 min",
    rating: "7.9 / 10",
    description: "A love story unfolds aboard the ill-fated RMS Titanic.",
    badge: "Classic",
  },
  {
    id: 8,
    title: "The Batman",
    genre: "Action",
    year: 2022,
    duration: "176 min",
    rating: "7.8 / 10",
    description:
      "Batman uncovers corruption in Gotham while facing a serial killer known as the Riddler.",
    badge: "DC",
  },
  {
    id: 9,
    title: "Frozen",
    genre: "Animation",
    year: 2013,
    duration: "102 min",
    rating: "7.4 / 10",
    description:
      "Two sisters discover the true meaning of love and family.",
    badge: "Family",
  },
  {
    id: 10,
    title: "Fast & Furious",
    genre: "Action",
    year: 2009,
    duration: "107 min",
    rating: "6.8 / 10",
    description:
      "Street racing and heists collide in a high-octane action adventure.",
    badge: "Racing",
  },
];

/* ================= PAGE ================= */

function MovieDetail() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div style={page}>
        <Navbar />
        <h1 style={{ textAlign: "center" }}>Movie Not Found</h1>
      </div>
    );
  }

  return (
    <div style={page}>
      <Navbar />

      <div style={detailBox}>
        <span style={badge}>{movie.badge}</span>

        <h1 style={movieTitle}>{movie.title}</h1>

        <div style={info}>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Year:</strong> {movie.year}</p>
          <p><strong>Duration:</strong> {movie.duration}</p>
          <p><strong>Rating:</strong> ⭐ {movie.rating}</p>
        </div>

        <p style={description}>{movie.description}</p>

        <Link to="/movies" style={btn}>← Back to Movies</Link>
      </div>
    </div>
  );
}

export default MovieDetail;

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
  paddingTop: "90px",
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

/* DETAIL */
const detailBox = {
  maxWidth: "700px",
  margin: "0 auto",
  backgroundColor: "#1f1f1f",
  padding: "40px",
  borderRadius: "18px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
};

const badge = {
  display: "inline-block",
  padding: "6px 14px",
  backgroundColor: "#e50914",
  borderRadius: "20px",
  fontSize: "24px",
  marginBottom: "18px",
};

const movieTitle = {
  fontSize: "40px",
  marginBottom: "20px",
};

const info = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
  marginBottom: "20px",
  fontSize: "23px",
};

const description = {
  fontSize: "25px",
  lineHeight: "1.6",
  opacity: 0.9,
  marginBottom: "30px",
};

const btn = {
  display: "inline-block",
  padding: "10px 22px",
  backgroundColor: "#e50914",
  borderRadius: "20px",
  fontSize: "22px",
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
};