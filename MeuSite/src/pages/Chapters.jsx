import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookLayout from "../components/BookLayout.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { getChapters, getStoriesList } from "../services/storage.js";
import { getCurrentUser, isWriter, canEditChapter } from "../services/auth.js";

import "../styles/chapters.css";
import "../styles/global.css";

export default function Chapters() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [chapters, setChapters] = useState([]);
  const [storiesList, setStoriesList] = useState([]);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
    setChapters(getChapters());
    setStoriesList(getStoriesList());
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
        <div className="story-shelf-header" style={{ flexWrap: "wrap", gap: "12px" }}>
          <div>
            <span className="script-font" style={{ fontSize: "1.6rem", color: "var(--middle-purple)" }}>
              fichário de memórias
            </span>
            <h1>Todos os Capítulos</h1>
          </div>

          {isWriter(currentUser) ? (
            <Link to="/create" className="btn-primary">
              + Novo Capítulo
            </Link>
          ) : (
            <Link to="/become-writer" className="btn-secondary" style={{ background: "var(--middle-purple)" }}>
              ✨ Tornar-se Escritor
            </Link>
          )}
        </div>

        <div className="chapters-grid">
          {chapters.map((chap) => {
            const parentStory = storiesList.find((s) => s.title === chap.storyTitle);
            const canEdit = canEditChapter(chap, parentStory, currentUser);

            return (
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
                  {canEdit && (
                    <button className="btn-outline" onClick={() => navigate(`/edit/${chap.id}`)} title="Editar capítulo próprio">
                      ✏️ Editar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BookLayout>
  );
}