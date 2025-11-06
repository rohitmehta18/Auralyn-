import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import DarkVeil from "../components/DarkVeil";
import "./Main.css";
import album1 from "../assets/karan.jpg";
import album2 from "../assets/logo.png";
import album3 from "../assets/prem.jpg";
import album4 from "../assets/navvan.jpg";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

export default function Main() {
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const scrollRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const musicData = [
    { id: 1, title: "Celestial Dreams", artist: "Aurora", cover: album1 },
    { id: 2, title: "Neon Nights", artist: "Skywave", cover: album2 },
    { id: 3, title: "Midnight Glow", artist: "Echo Pulse", cover: album3 },
    { id: 4, title: "Lost Frequencies", artist: "Lunaris", cover: album4 },
    { id: 5, title: "Silver Horizon", artist: "Kairo", cover: album1 },
    { id: 6, title: "Velvet Waves", artist: "Drift Noir", cover: album3 },
    { id: 7, title: "Dreamlight", artist: "Horizon", cover: album2 },
    { id: 8, title: "Golden Mirage", artist: "Noir Nova", cover: album4 },
    { id: 9, title: "Cosmic Waves", artist: "Pulse", cover: album3 },
  ];

  const repeatedRows = [
    { title: "Trending Now", data: [...musicData, ...musicData] },
    { title: "New Releases", data: [...musicData, ...musicData] },
    { title: "Top Picks for You", data: [...musicData, ...musicData] },
  ];

  const filteredData = (data) =>
    data.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.artist.toLowerCase().includes(search.toLowerCase())
    );

  const scroll = (index, direction) => {
    const container = scrollRefs.current[index];
    if (container) {
      const scrollAmount = direction === "left" ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="main-container">
      <DarkVeil
        hueShift={20}
        noiseIntensity={0.02}
        scanlineIntensity={0.04}
        scanlineFrequency={2.0}
        warpAmount={0.05}
        speed={0.6}
      />

      <Navbar />

      <div className={`search-bar ${scrolled ? "scrolled" : ""}`}>
        <input
          type="text"
          placeholder="Search songs, artists, or albums..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <section className="music-section">
        {repeatedRows.map((row, index) => (
          <div key={index} className="music-row">
            <div className="row-header">
              <h2 className="section-title">{row.title}</h2>
              <div className="row-controls">
                <button
                  className="nav-btn"
                  onClick={() => scroll(index, "left")}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  className="nav-btn"
                  onClick={() => scroll(index, "right")}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="scroll-area" ref={(el) => (scrollRefs.current[index] = el)}>
              {filteredData(row.data).map((song, i) => (
                <div key={i} className="music-tile">
                  <div className="tile-media">
                    <img src={song.cover} alt={song.title} className="tile-img" />
                    <div className="tile-overlay"></div>
                    <div className="tile-info">
                      <div className="tile-info-text">
                        <h3 className="tile-title">{song.title}</h3>
                        <p className="tile-artist">{song.artist}</p>
                      </div>
                      <button className="play-btn in-info">
                        <Play size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
