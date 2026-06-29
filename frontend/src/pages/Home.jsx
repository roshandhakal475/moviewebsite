import React from "react";
import {
  FaSearch,
  FaPlay,
  FaStar,
  FaChevronRight,
  FaBars,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const trendingMovies = [
  {
    id: 1,
    title: "Interstellar",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.9,
  },
  {
    id: 2,
    title: "The Batman",
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    rating: 8.3,
  },
  {
    id: 3,
    title: "Avatar 2",
    image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    rating: 8.1,
  },
  {
    id: 4,
    title: "Joker",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    rating: 8.4,
  },
];

const popularMovies = [
  {
    id: 1,
    title: "Dune: Part Two",
    genre: "Action • Adventure • Sci-Fi",
    image: "https://picsum.photos/400/600?random=1",
  },
  {
    id: 2,
    title: "Oppenheimer",
    genre: "Biography • Drama • History",
    image: "https://picsum.photos/400/600?random=2",
  },
  {
    id: 3,
    title: "Barbie",
    genre: "Adventure • Comedy • Fantasy",
    image: "https://picsum.photos/400/600?random=3",
  },
  {
    id: 4,
    title: "The Marvels",
    genre: "Action • Adventure • Sci-Fi",
    image: "https://picsum.photos/400/600?random=4",
  },
  {
    id: 5,
    title: "Killers of the Flower Moon",
    genre: "Crime • Drama • History",
    image: "https://picsum.photos/400/600?random=5",
  },
  {
    id: 6,
    title: "Poor Things",
    genre: "Comedy • Drama • Romance",
    image: "https://picsum.photos/400/600?random=6",
  },
  {
    id: 7,
    title: "The Zone of Interest",
    genre: "Drama • History • War",
    image: "https://picsum.photos/400/600?random=7",
  },
  {
    id: 8,
    title: "Past Lives",
    genre: "Drama • Romance",
    image: "https://picsum.photos/400/600?random=8",
  },
];

const Home = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* ================= HEADER ================= */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <h1 className="text-3xl font-bold text-red-600 cursor-pointer">
            MovieFlix
          </h1>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#" className="hover:text-red-500 transition">
              Home
            </a>
            <a href="#" className="hover:text-red-500 transition">
              Movies
            </a>
            <a href="#" className="hover:text-red-500 transition">
              TV Shows
            </a>
            <a href="#" className="hover:text-red-500 transition">
              Trending
            </a>
            <a href="#" className="hover:text-red-500 transition">
              My List
            </a>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-5">
            <FaSearch className="cursor-pointer hover:text-red-500" size={20} />

            <button className="hidden md:block bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold transition">
              Sign In
            </button>

            <FaBars className="md:hidden cursor-pointer" size={24} />
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('https://wallpapercave.com/wp/wp1945897.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Unlimited Movies,
            <br />
            TV Shows & More
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-2xl">
            Discover thousands of blockbuster movies and binge-worthy TV shows.
            Stream anytime, anywhere.
          </p>

          {/* Search */}
          <div className="mt-8 flex bg-white rounded-full overflow-hidden w-full max-w-xl">
            <input
              type="text"
              placeholder="Search movies..."
              className="flex-1 px-6 py-4 text-black outline-none"
            />

            <button className="bg-red-600 hover:bg-red-700 px-6 flex items-center justify-center">
              <FaSearch size={20} className="text-white" />
            </button>
          </div>

          <button className="mt-8 bg-red-600 hover:bg-red-700 px-8 py-4 rounded-full flex items-center gap-3 text-lg font-semibold transition">
            <FaPlay className="text-white" size={20} />
            Watch Now
          </button>
        </div>
      </section>

      {/* ================= TRENDING ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">Trending Movies</h2>

          <button className="flex items-center gap-2 text-red-500 hover:text-red-400 transition">
            View All
            <FaChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trendingMovies.map((movie) => (
            <div
              key={movie.id}
              className="group cursor-pointer hover:-translate-y-2 transition duration-300"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-[380px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <h3 className="mt-4 text-lg font-semibold">{movie.title}</h3>

              <div className="flex items-center gap-2 mt-2 text-yellow-400">
                <FaStar className="text-yellow-400" size={18} />
                {movie.rating}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= POPULAR ================= */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-10">Popular Movies</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularMovies.map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold">{movie.title}</h3>

                  <p className="text-gray-400 text-sm mt-2">{movie.genre}</p>

                  <button className="mt-5 w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10">
            {/* Logo */}
            <div>
              <h2 className="text-3xl font-bold text-red-600">MovieFlix</h2>

              <p className="mt-4 text-gray-400">
                Watch unlimited movies and TV shows anytime, anywhere.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold text-xl mb-4">Quick Links</h3>

              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-red-500 cursor-pointer transition">
                  Home
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  Movies
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  TV Shows
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  Trending
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold text-xl mb-4">Categories</h3>

              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-red-500 cursor-pointer transition">
                  Action
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  Comedy
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  Adventure
                </li>
                <li className="hover:text-red-500 cursor-pointer transition">
                  Animation
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold text-xl mb-4">Follow Us</h3>

              <div className="flex gap-4">
                <FaFacebook
                  className="hover:text-red-500 cursor-pointer transition"
                  size={24}
                />
                <FaInstagram
                  className="hover:text-red-500 cursor-pointer transition"
                  size={24}
                />
                <FaTwitter
                  className="hover:text-red-500 cursor-pointer transition"
                  size={24}
                />
                <FaYoutube
                  className="hover:text-red-500 cursor-pointer transition"
                  size={24}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
            © 2026 MovieFlix. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
