import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getChapterById, updateChapter, deleteChapter, getStoriesList } from "../services/storage";
import { getCurrentUser, isWriter, canEditChapter } from "../services/auth";

import "../styles/editor.css";
import "../styles/global.css";

export default function EditChapter() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const chapter = getChapterById(id);

  const [title, setTitle] = useState(chapter?.title || "");
  const [content, setContent] = useState(chapter?.content || "");
  const [mood, setMood] = useState(chapter?.mood || "✨ Aconchegante");
  const [image, setImage] = useState(chapter?.image || "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
    if (chapter) {
      setTitle(chapter.title || "");
      setContent(chapter.content || "");
      setMood(chapter.mood || "✨ Aconchegante");
      setImage(chapter.image || "");
    }
  }, [id]);

  if (!chapter) {
    return (
      <div className="editor-page" style={{ textAlign: "center", paddingTop: "80px", padding: "20px" }}>
        <h2>Capítulo não encontrado 🌸</h2>
        <button className="btn-primary" onClick={() => navigate("/stories")}>
          Voltar para Histórias
        </button>
      </div>
    );
  }

  const storiesList = getStoriesList();
  const parentStory = storiesList.find((s) => s.title === chapter.storyTitle);
  const isOwner = canEditChapter(chapter, parentStory, currentUser);

  // GUARDA DE PERMISSÃO: Apenas o autor pode editar o seu capítulo
  if (!isOwner) {
    return (
      <div className="editor-page">
        <div className="editor-container" style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: "3rem" }}>🔒✨</span>
          <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: "10px 0" }}>
            Acesso Restrito ao Autor
          </h2>
          <p style={{ color: "var(--brown-chocolate)", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto 20px auto" }}>
            Você só pode editar ou excluir os capítulos das suas próprias histórias. Este capítulo pertence a outro escritor!
          </p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-outline" onClick={() => navigate(-1)}>
              ← Voltar
            </button>
            <Link to="/stories" className="btn-primary">
              📚 Ver Minhas Histórias
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    setIsSaving(true);
    updateChapter(id, { title, content, mood, image });
    setTimeout(() => {
      setIsSaving(false);
      navigate(`/chapter/${id}`);
    }, 300);
  };

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja apagar este capítulo?")) {
      deleteChapter(id);
      navigate("/stories");
    }
  };

  return (
    <div className="editor-page">
      <div className="editor-container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", borderBottom: "2px dashed var(--middle-purple)", paddingBottom: "15px", flexWrap: "wrap", gap: "10px" }}>
          <button className="btn-outline" onClick={() => navigate(-1)}>
            ← Voltar
          </button>

          <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: 0, textAlign: "center" }}>
            ✏️ Editar Capítulo
          </h2>

          <button className="btn-danger" onClick={handleDelete}>
            🗑️ Excluir
          </button>
        </div>

        <div className="form-group" style={{ marginBottom: "15px" }}>
          <label>📝 Título do Capítulo:</label>
          <input
            type="text"
            className="chapter-title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título do capítulo"
          />
        </div>

        <div className="editor-grid-two-col">
          <div className="form-group">
            <label>✨ Humor / Sentimento:</label>
            <input
              type="text"
              className="form-input"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Ex: 🎀 Feliz"
            />
          </div>

          <div className="form-group">
            <label>🖼️ URL da Imagem / Foto:</label>
            <input
              type="text"
              className="form-input"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="URL da imagem (http...)"
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: "20px" }}>
          <label>✍️ Conteúdo do Capítulo:</label>
          <textarea
            className="chapter-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva seu capítulo aqui..."
          />
        </div>

        <div className="editor-buttons">
          <button className="btn-primary" onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Salvando..." : "💾 Salvar Alterações"}
          </button>
          <button className="btn-outline" onClick={() => navigate(-1)}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
