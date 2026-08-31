import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getStoriesList, getChaptersByStory, updateStoryDetails, deleteStory } from "../services/storage";
import { getCurrentUser, isWriter, canEditStory } from "../services/auth";

import "../styles/editor.css";
import "../styles/global.css";

export default function EditStory() {
  const { storyTitle } = useParams();
  const navigate = useNavigate();
  const decodedTitle = decodeURIComponent(storyTitle || "");
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  
  const storiesList = getStoriesList();
  const existingStoryObj = storiesList.find((s) => s.title === decodedTitle) || {
    title: decodedTitle,
    author: "",
    description: "",
    coverImage: ""
  };

  const chapters = getChaptersByStory(decodedTitle);

  const [title, setTitle] = useState(existingStoryObj.title);
  const [author, setAuthor] = useState(existingStoryObj.author || "");
  const [description, setDescription] = useState(existingStoryObj.description || "");
  const [coverImage, setCoverImage] = useState(existingStoryObj.coverImage || "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
    setTitle(existingStoryObj.title);
    setAuthor(existingStoryObj.author || "");
    setDescription(existingStoryObj.description || "");
    setCoverImage(existingStoryObj.coverImage || "");
  }, [storyTitle]);

  const isOwner = canEditStory(existingStoryObj, currentUser);

  // GUARDA DE PERMISSÃO: Apenas o autor pode editar a história
  if (!isOwner) {
    return (
      <div className="editor-page">
        <div className="editor-container" style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: "3rem" }}>🔒📚</span>
          <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: "10px 0" }}>
            Acesso Restrito ao Autor da História
          </h2>
          <p style={{ color: "var(--brown-chocolate)", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto 20px auto" }}>
            Você só tem permissão para editar suas próprias histórias. Esta obra foi escrita por <strong>{existingStoryObj.author || "outro escritor"}</strong>!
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
    if (!title.trim()) {
      alert("O título da história não pode estar vazio!");
      return;
    }

    setIsSaving(true);
    updateStoryDetails(decodedTitle, {
      title: title.trim(),
      author: author.trim() || currentUser?.name || "Autor Anônimo",
      description: description.trim(),
      coverImage: coverImage.trim()
    });

    setTimeout(() => {
      setIsSaving(false);
      navigate("/stories");
    }, 300);
  };

  const handleDeleteStory = () => {
    if (window.confirm(`Tem certeza que deseja apagar a história "${decodedTitle}" e todos os seus capítulos?`)) {
      deleteStory(decodedTitle);
      navigate("/stories");
    }
  };

  return (
    <div className="editor-page">
      <div className="editor-container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px", borderBottom: "2px dashed var(--middle-purple)", paddingBottom: "15px", flexWrap: "wrap", gap: "10px" }}>
          <button className="btn-outline" onClick={() => navigate(-1)}>
            ← Voltar
          </button>
          <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: 0, textAlign: "center" }}>
            ✏️ Editar Informações da História
          </h2>
          <button className="btn-danger" onClick={handleDeleteStory}>
            🗑️ Excluir História
          </button>
        </div>

        <div className="editor-grid-story-form" style={{ marginBottom: "25px" }}>
          <div className="form-main">
            <div className="form-group">
              <label>📖 Título da História:</label>
              <input
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Digite o título da história..."
              />
            </div>

            <div className="form-group">
              <label>👤 Autor(a) / Escritor(a):</label>
              <input
                type="text"
                className="form-input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nome do autor(a)..."
              />
            </div>

            <div className="form-group">
              <label>📜 Sinopse / Descrição da História:</label>
              <textarea
                className="form-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Resumo ou introdução da história..."
                style={{ minHeight: "150px" }}
              />
            </div>
          </div>

          <aside className="form-sidebar-panel">
            <div className="form-group">
              <h3 className="panel-section-title">🖼️ URL da Capa</h3>
              <input
                type="text"
                className="form-input"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="URL da imagem da capa..."
              />
              {coverImage && (
                <div className="photo-frame-preview" style={{ marginTop: "15px" }}>
                  <div className="photo-tape" />
                  <img src={coverImage} alt="Capa" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
              )}
            </div>
          </aside>
        </div>

        <div style={{ background: "#FFF0F6", padding: "20px", borderRadius: "16px", border: "1.5px solid var(--middle-purple)", marginBottom: "30px" }}>
          <h3 style={{ color: "var(--jacarta)", marginTop: 0, marginBottom: "12px", fontFamily: "Playfair Display" }}>
            Capítulos nesta História ({chapters.length}):
          </h3>
          {chapters.length === 0 ? (
            <p style={{ color: "var(--old-lavender)", margin: 0 }}>Nenhum capítulo associado.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {chapters.map((chap) => (
                <div key={chap.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", padding: "10px 15px", borderRadius: "10px", border: "1px solid #E8D3DF", flexWrap: "wrap", gap: "8px" }}>
                  <span style={{ fontWeight: "600", color: "var(--jacarta)" }}>{chap.title}</span>
                  <span style={{ fontSize: "0.85rem", color: "var(--old-lavender)", fontFamily: "Fredoka, sans-serif" }}>
                    📅 {chap.date || "Sem Data"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="editor-buttons">
          <button className="btn-primary" onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Salvando..." : "💾 Salvar Informações"}
          </button>
          <button className="btn-outline" onClick={() => navigate(-1)}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
