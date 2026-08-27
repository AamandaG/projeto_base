import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookLayout from "../components/BookLayout.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { getChapters } from "../services/storage.js";

import "../styles/chapters.css";
import "../styles/global.css";

export default function Chapters() {
  const navigate = useNavigate();
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    setChapters(getChapters());
  }, []);

  return (
    <BookLayout
      sidebar={
        <Sidebar
          chapters={chapters}
          setCurrentChapter={(chap) => navigate(`/chapter/${chap.id}`)}
        />
      }
    >
      <div className="stories-content-inner">
        <div className="story-shelf-header">
          <div>
            <span className="script-font" style={{ fontSize: "1.6rem", color: "var(--middle-purple)" }}>
              fichário de memórias
            </span>
            <h1>Todos os Capítulos</h1>
          </div>

          <Link to="/create" className="btn-primary">
            + Novo Capítulo
          </Link>
        </div>

        <div className="chapters-grid">
          {chapters.map((chap) => (
            <div key={chap.id} className="chapter-shelf-card">
              <div>
                <div style={{ fontSize: "0.8rem", color: "var(--old-lavender)", marginBottom: "6px", fontFamily: "Fredoka, sans-serif" }}>
                  📅 {chap.date || "Sem Data"} • {chap.storyTitle}
                </div>
                <h3>{chap.title}</h3>
                <p>
                  {chap.content ? chap.content.substring(0, 110) + "..." : "Capítulo sem texto."}
                </p>
              </div>

              <div className="chapter-shelf-actions">
                <button className="btn-primary" onClick={() => navigate(`/chapter/${chap.id}`)}>
                  📖 Ler
                </button>
                <button className="btn-outline" onClick={() => navigate(`/edit/${chap.id}`)}>
                  ✏️ Editar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BookLayout>
  );
}