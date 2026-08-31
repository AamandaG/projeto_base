import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import BookLayout from "../components/BookLayout.jsx";
import Sidebar from "../components/Sidebar.jsx";
import ShareModal from "../components/ShareModal.jsx";
import {
  getChapterById,
  getChapters,
  getStoriesList,
  deleteChapter,
  getChapterLikes,
  toggleLikeChapter,
  getChapterComments,
  addCommentToChapter
} from "../services/storage.js";
import { getCurrentUser, canEditChapter } from "../services/auth.js";

import "../styles/book-layout.css";
import "../styles/global.css";

export default function ReadChapter() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [chapters, setChapters] = useState([]);
  const [currentChapter, setCurrentChapter] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);

  // Curtidas & Recadinhos
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newCommentAuthor, setNewCommentAuthor] = useState("");
  const [newCommentText, setNewCommentText] = useState("");

  useEffect(() => {
    setCurrentUser(getCurrentUser());
    const allChapters = getChapters();
    setChapters(allChapters);
    const found = getChapterById(id);
    if (found) {
      setCurrentChapter(found);
      setLikes(getChapterLikes(found.id));
      setComments(getChapterComments(found.id));
    } else if (allChapters.length > 0) {
      setCurrentChapter(allChapters[0]);
      setLikes(getChapterLikes(allChapters[0].id));
      setComments(getChapterComments(allChapters[0].id));
    }
  }, [id]);

  if (!currentChapter) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2>Capítulo não encontrado 🌸</h2>
        <button className="btn-primary" onClick={() => navigate("/stories")}>
          Voltar para Histórias
        </button>
      </div>
    );
  }

  const storiesList = getStoriesList();
  const parentStory = storiesList.find((s) => s.title === currentChapter.storyTitle);
  const isChapterOwner = canEditChapter(currentChapter, parentStory, currentUser);

  const currentIndex = chapters.findIndex((c) => String(c.id) === String(currentChapter.id));
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  const handleDelete = () => {
    if (!isChapterOwner) {
      alert("Apenas o autor deste capítulo pode excluí-lo! 🌸");
      return;
    }
    if (window.confirm(`Deseja realmente apagar o capítulo "${currentChapter.title}"?`)) {
      deleteChapter(currentChapter.id);
      navigate("/stories");
    }
  };

  const handleLike = () => {
    const newCount = toggleLikeChapter(currentChapter.id);
    setLikes(newCount);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const updatedComments = addCommentToChapter(currentChapter.id, {
      author: newCommentAuthor || currentUser?.name || "Leitor(a) Anônimo(a)",
      text: newCommentText
    });

    setComments(updatedComments);
    setNewCommentText("");
  };

  return (
    <BookLayout
      sidebar={
        <Sidebar
          chapters={chapters}
          currentChapter={currentChapter}
          setCurrentChapter={(chap) => navigate(`/chapter/${chap.id}`)}
        />
      }
    >
      <div className="read-chapter-paper">
        {/* CABEÇALHO DA PÁGINA DO LIVRO */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", borderBottom: "2px dashed var(--middle-purple)", paddingBottom: "15px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
              <span className="script-font" style={{ fontSize: "1.8rem", color: "var(--middle-purple)" }}>
                welcome to my story...
              </span>
              <span style={{ background: "var(--queen-pink)", padding: "3px 10px", borderRadius: "12px", fontSize: "0.8rem", color: "var(--brown-chocolate)", fontWeight: "bold" }}>
                {currentChapter.storyTitle || "Minha História"}
              </span>
              {currentChapter.author && (
                <span style={{ fontSize: "0.78rem", color: "var(--old-lavender)" }}>
                  por {currentChapter.author} {isChapterOwner ? "⭐" : ""}
                </span>
              )}
            </div>
            <h1 style={{ fontSize: "2.4rem", fontFamily: "Playfair Display", color: "var(--jacarta)", margin: 0, lineHeight: "1.2" }}>
              {currentChapter.title}
            </h1>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: "0.85rem", padding: "8px 14px" }} onClick={() => setShowShareModal(true)}>
              🔗 Compartilhar
            </button>

            {/* APENAS O AUTOR DO CAPÍTULO PODE EDITAR E EXCLUIR */}
            {isChapterOwner && (
              <>
                <Link to={`/edit/${currentChapter.id}`} className="btn-secondary" style={{ fontSize: "0.85rem", padding: "8px 14px", textDecoration: "none" }} title="Editar este capítulo">
                  ✏️ Editar
                </Link>
                <button className="btn-danger" style={{ fontSize: "0.85rem", padding: "8px 12px" }} onClick={handleDelete} title="Excluir Capítulo">
                  🗑️
                </button>
              </>
            )}
          </div>
        </div>

        {/* METADADOS DA PÁGINA & BOTAO DE CURTIDA */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px", fontSize: "0.9rem", color: "var(--old-lavender)", fontFamily: "Fredoka, sans-serif", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <span>📅 {currentChapter.date || "2026-08-20"}</span>
            <span>•</span>
            <span>Humor: {currentChapter.mood || "✨ Aconchegante"}</span>
          </div>

          <button
            onClick={handleLike}
            className="btn-outline"
            style={{ borderRadius: "20px", padding: "6px 14px", fontSize: "0.85rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            ❤️ <span style={{ fontWeight: "bold", color: "var(--brown-chocolate)" }}>{likes}</span> leitores amaram
          </button>
        </div>

        {/* MOLDURA DE FOTO RESPONSIVA SE HOUVER IMAGEM */}
        {currentChapter.image && (
          <div className="chapter-reading-photo-container">
            <div className="chapter-reading-photo-frame">
              <div className="chapter-reading-photo-tape" />
              <img src={currentChapter.image} alt={currentChapter.title} className="chapter-reading-photo-img" />
              <div className="chapter-reading-photo-caption">
                {currentChapter.date} ☆
              </div>
            </div>
          </div>
        )}

        {/* CONTEÚDO PAUTADO DO TEXTO */}
        <div className="chapter-reading-text-body">
          {currentChapter.content}
        </div>

        {/* BOTÕES DE PAGINAÇÃO DE CAPÍTULOS */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", paddingTop: "20px", borderTop: "1.5px dashed var(--middle-purple)", flexWrap: "wrap", gap: "10px" }}>
          {prevChapter ? (
            <button className="btn-outline" onClick={() => navigate(`/chapter/${prevChapter.id}`)}>
              ← Anterior
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button className="btn-primary" onClick={() => navigate(`/chapter/${nextChapter.id}`)}>
              Próximo Capítulo →
            </button>
          ) : (
            isChapterOwner && (
              <Link to="/create" className="btn-primary">
                + Novo Capítulo
              </Link>
            )
          )}
        </div>

        {/* MURAL DE RECADINHOS DO LEITOR */}
        <div style={{ marginTop: "50px", background: "#FFF0F6", border: "2px solid var(--middle-purple)", borderRadius: "22px", padding: "22px 18px", boxShadow: "0 8px 20px rgba(209, 131, 169, 0.15)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", borderBottom: "1.5px solid var(--middle-purple)", paddingBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
            <h3 style={{ fontSize: "1.3rem", color: "var(--jacarta)", margin: 0, fontFamily: "Playfair Display" }}>
              💌 Mural de Recadinhos ({comments.length})
            </h3>

            <button className="btn-secondary" style={{ fontSize: "0.8rem", padding: "6px 12px" }} onClick={() => setShowShareModal(true)}>
              🔗 Compartilhar
            </button>
          </div>

          {/* FORMULÁRIO DE RECADINHO */}
          <form onSubmit={handleAddComment} style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <input
                type="text"
                className="form-input"
                placeholder={currentUser?.name ? `Comentar como ${currentUser.name}...` : "Seu nome ou apelido de leitor..."}
                value={newCommentAuthor}
                onChange={(e) => setNewCommentAuthor(e.target.value)}
                style={{ flex: 1, minWidth: "180px", padding: "8px 12px", fontSize: "0.95rem" }}
              />
              <button type="submit" className="btn-primary" style={{ padding: "8px 18px", fontSize: "0.9rem" }}>
                💌 Enviar Recadinho
              </button>
            </div>
            <textarea
              className="form-textarea"
              placeholder="Deixe uma mensagem fofa ou recadinho para o escritor desta história..."
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              style={{ minHeight: "75px", padding: "10px", fontSize: "0.95rem", lineHeight: "1.4" }}
              required
            />
          </form>

          {/* LISTA DE RECADINHOS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {comments.length === 0 ? (
              <p style={{ color: "var(--old-lavender)", fontStyle: "italic", textAlign: "center", margin: "10px 0" }}>
                Seja o primeiro a deixar um recadinho carinhoso nesta página! ✨
              </p>
            ) : (
              comments.map((c) => (
                <div key={c.id} style={{ background: "white", padding: "12px 15px", borderRadius: "12px", border: "1px solid #E8D3DF" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px", fontSize: "0.82rem", color: "var(--old-lavender)", fontFamily: "Fredoka, sans-serif" }}>
                    <span style={{ fontWeight: "bold", color: "var(--jacarta)" }}>🎀 {c.author}</span>
                    <span>{c.date}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--brown-chocolate)" }}>
                    {c.text}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MODAL DE COMPARTILHAMENTO */}
      {showShareModal && (
        <ShareModal
          title={currentChapter.title}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </BookLayout>
  );
}
