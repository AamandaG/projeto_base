import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, isWriter } from "../services/auth";
import "../styles/sidebar.css";

export default function Sidebar({
  chapters = [],
  currentChapter,
  setCurrentChapter,
  createNewChapter
}) {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleCreateNew = () => {
    if (!isWriter(user)) {
      navigate("/become-writer");
      return;
    }
    if (createNewChapter) {
      createNewChapter();
    } else {
      navigate("/create");
    }
  };

  return (
    <div className="sidebar-content">
      <div className="sidebar-header">
        <h1>Capítulos</h1>
      </div>

      <div className="sidebar-nav-actions">
        {isWriter(user) ? (
          <button className="btn-sidebar-add" onClick={handleCreateNew}>
            + Novo Capítulo
          </button>
        ) : (
          <Link to="/become-writer" className="btn-sidebar-add" style={{ textDecoration: "none", textAlign: "center", fontSize: "0.82rem" }}>
            ✨ Quero Escrever
          </Link>
        )}
        <Link to="/" className="btn-sidebar-home" title="Página Inicial">
          🏠
        </Link>
        <Link to="/stories" className="btn-sidebar-home" title="Minhas Histórias">
          📚
        </Link>
      </div>

      <div className="chapters-tab-list">
        {chapters.length === 0 ? (
          <div className="empty-state" style={{ textAlign: "center", padding: "20px", color: "var(--old-lavender)", fontSize: "0.9rem" }}>
            Nenhum capítulo disponível no momento. ✨
          </div>
        ) : (
          chapters.map((chapter) => {
            const isActive = currentChapter?.id === chapter.id;
            return (
              <div
                key={chapter.id}
                className={`memo-tab-card ${isActive ? "active" : ""}`}
                onClick={() => setCurrentChapter ? setCurrentChapter(chapter) : navigate(`/chapter/${chapter.id}`)}
              >
                <div className="memo-date-badge">
                  <span>🎀 {chapter.date || "Sem Data"}</span>
                  <span>{chapter.mood || "✨"}</span>
                </div>
                <div className="memo-chapter-title">
                  {chapter.title || "Capítulo Sem Título"}
                </div>
                <div className="memo-story-tag">
                  📖 {chapter.storyTitle || "Minha História"}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}