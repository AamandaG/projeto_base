import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getChapterById, updateChapter, deleteChapter } from "../services/storage";

import "../styles/editor.css";
import "../styles/global.css";

export default function EditChapter() {
  const { id } = useParams();
  const navigate = useNavigate();
  const chapter = getChapterById(id);

  const [title, setTitle] = useState(chapter?.title || "");
  const [content, setContent] = useState(chapter?.content || "");
  const [mood, setMood] = useState(chapter?.mood || "✨ Aconchegante");
  const [image, setImage] = useState(chapter?.image || "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (chapter) {
      setTitle(chapter.title || "");
      setContent(chapter.content || "");
      setMood(chapter.mood || "✨ Aconchegante");
      setImage(chapter.image || "");
    }
  }, [id]);

  if (!chapter) {
    return (
      <div className="editor-page" style={{ textAlign: "center", paddingTop: "80px" }}>
        <h2>Capítulo não encontrado 🌸</h2>
        <button className="btn-primary" onClick={() => navigate("/stories")}>
          Voltar
        </button>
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", borderBottom: "2px dashed var(--middle-purple)", paddingBottom: "15px" }}>
          <button className="btn-outline" onClick={() => navigate(-1)}>
            ← Voltar
          </button>

          <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: 0 }}>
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "20px" }}>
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
