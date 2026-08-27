import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookLayout from "../components/BookLayout.jsx";
import ShareModal from "../components/ShareModal.jsx";
import {
  getStoriesList,
  getStories,
  deleteStory,
  exportAllData,
  importData
} from "../services/storage.js";

import "../styles/chapters.css";
import "../styles/global.css";

export default function Stories() {
  const navigate = useNavigate();
  const [storiesList, setStoriesList] = useState(getStoriesList());
  const storiesMap = getStories();

  const [selectedStoryTitle, setSelectedStoryTitle] = useState(storiesList[0]?.title || null);
  const [shareStoryTitle, setShareStoryTitle] = useState(null);

  useEffect(() => {
    const list = getStoriesList();
    setStoriesList(list);
    if (list.length > 0 && !selectedStoryTitle) {
      setSelectedStoryTitle(list[0].title);
    }
  }, []);

  const selectedStoryObj = storiesList.find((s) => s.title === selectedStoryTitle) || {
    title: selectedStoryTitle,
    author: "Autor",
    description: "Sem descrição cadastrada.",
    coverImage: ""
  };

  const currentStoryChapters = selectedStoryTitle && storiesMap[selectedStoryTitle] ? storiesMap[selectedStoryTitle] : [];

  const handleDeleteStory = (titleToDelete) => {
    if (window.confirm(`Tem certeza que deseja apagar a história "${titleToDelete}" e todos os seus capítulos?`)) {
      deleteStory(titleToDelete);
      const updatedList = getStoriesList();
      setStoriesList(updatedList);
      setSelectedStoryTitle(updatedList[0]?.title || null);
    }
  };

  const handleExport = () => {
    const dataStr = exportAllData();
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `storybook-diary-historias-${Date.now()}.json`;
    link.click();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const success = importData(content);
      if (success) {
        alert("Histórias e capítulos importados com sucesso! ✨");
        const list = getStoriesList();
        setStoriesList(list);
        if (list.length > 0) setSelectedStoryTitle(list[0].title);
      } else {
        alert("Ops! Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <BookLayout
      sidebar={
        <div style={{ width: "100%" }}>
          <div className="sidebar-header">
            <h1>Histórias</h1>
          </div>

          <div className="sidebar-nav-actions" style={{ flexDirection: "column", gap: "8px" }}>
            {/* BOTÃO DE VOLTAR PARA O HOME */}
            <Link to="/" className="btn-outline" style={{ textDecoration: "none", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", width: "100%", padding: "10px" }}>
              🏠 Voltar para o Home
            </Link>
            <Link to="/create" className="btn-sidebar-add" style={{ textDecoration: "none", textAlign: "center", width: "100%" }}>
              ✨ Criar História ou Capítulo
            </Link>
          </div>

          <div className="chapters-tab-list" style={{ marginTop: "15px" }}>
            {storiesList.length === 0 ? (
              <div className="empty-state">Nenhuma história criada ainda</div>
            ) : (
              storiesList.map((story) => {
                const count = storiesMap[story.title] ? storiesMap[story.title].length : 0;
                const isActive = selectedStoryTitle === story.title;
                return (
                  <div
                    key={story.id || story.title}
                    className={`memo-tab-card ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedStoryTitle(story.title)}
                  >
                    <div className="memo-date-badge">
                      <span>📚 {count} capítulo(s)</span>
                      <span>✍️ {story.author || "Autor"}</span>
                    </div>
                    <div className="memo-chapter-title">
                      {story.title}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* DADOS DE COMPARTILHAMENTO DE ARQUIVO DE HISTÓRIA */}
          <div style={{ marginTop: "35px", paddingTop: "15px", borderTop: "1.5px dashed var(--middle-purple)", display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--old-lavender)", textAlign: "center", fontWeight: "bold" }}>
              🌐 Trocar Histórias com Amigos
            </span>
            <button className="btn-outline" style={{ fontSize: "0.75rem", padding: "6px 10px" }} onClick={handleExport}>
              📥 Baixar Minhas Histórias (JSON)
            </button>
            <label className="btn-secondary" style={{ fontSize: "0.75rem", padding: "6px 10px", textAlign: "center", cursor: "pointer" }}>
              📤 Carregar Histórias de Amigo
              <input type="file" accept=".json" onChange={handleImport} style={{ display: "none" }} />
            </label>
          </div>
        </div>
      }
    >
      <div className="stories-content-inner">
        {selectedStoryTitle ? (
          <>
            {/* BOTÃO DE VOLTAR PARA O HOME NO CABEÇALHO DA PÁGINA */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <Link to="/" className="btn-outline" style={{ fontSize: "0.88rem", padding: "8px 14px", textDecoration: "none" }}>
                ← Voltar para o Home
              </Link>
            </div>

            {/* CARD CABEÇALHO DA HISTÓRIA COM CAPA, AUTOR E DESCRIÇÃO */}
            <div className="story-shelf-header" style={{ alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
              {selectedStoryObj.coverImage && (
                <div style={{ width: "110px", height: "130px", background: "white", padding: "6px", borderRadius: "8px", boxShadow: "0 6px 14px rgba(0,0,0,0.12)", border: "1px solid #E5D5DF", transform: "rotate(-2deg)" }}>
                  <img src={selectedStoryObj.coverImage} alt={selectedStoryTitle} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }} />
                </div>
              )}

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <span className="script-font" style={{ fontSize: "1.6rem", color: "var(--middle-purple)" }}>
                    livro de histórias
                  </span>
                  <span style={{ background: "var(--queen-pink)", padding: "2px 10px", borderRadius: "10px", fontSize: "0.8rem", color: "var(--brown-chocolate)", fontWeight: "bold" }}>
                    Escrito por {selectedStoryObj.author || "Escritor do Diário"}
                  </span>
                </div>

                <h1 style={{ fontSize: "2.3rem", margin: "0 0 8px 0" }}>{selectedStoryTitle}</h1>

                <p style={{ color: "var(--brown-chocolate)", fontSize: "1.05rem", fontStyle: "italic", margin: 0, maxWidth: "600px" }}>
                  "{selectedStoryObj.description || "Sem descrição disponível."}"
                </p>
              </div>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  className="btn-primary"
                  onClick={() => setShareStoryTitle(selectedStoryTitle)}
                >
                  🔗 Compartilhar
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => navigate(`/edit-story/${encodeURIComponent(selectedStoryTitle)}`)}
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn-danger"
                  onClick={() => handleDeleteStory(selectedStoryTitle)}
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>

            <h3 style={{ fontFamily: "Playfair Display", color: "var(--jacarta)", margin: "25px 0 15px 0" }}>
              📖 Capítulos ({currentStoryChapters.length})
            </h3>

            {currentStoryChapters.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", background: "white", borderRadius: "16px", border: "2px dashed var(--middle-purple)" }}>
                <p style={{ fontSize: "1.1rem", color: "var(--old-lavender)", margin: "0 0 15px 0" }}>
                  Esta história ainda não possui capítulos escritos.
                </p>
                <Link to="/create" className="btn-primary">
                  ✍️ Escrever Primeiro Capítulo
                </Link>
              </div>
            ) : (
              <div className="chapters-grid">
                {currentStoryChapters.map((chap) => (
                  <div key={chap.id} className="chapter-shelf-card">
                    <div>
                      <div style={{ fontSize: "0.8rem", color: "var(--old-lavender)", marginBottom: "6px", fontFamily: "Fredoka, sans-serif" }}>
                        📅 {chap.date || "Sem Data"} • {chap.mood || "✨"}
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
            )}
          </>
        ) : (
          <div style={{ textAlign: "center", paddingTop: "80px" }}>
            <span style={{ fontSize: "3rem" }}>📚</span>
            <h2 style={{ fontFamily: "Playfair Display", color: "var(--jacarta)", marginTop: "10px" }}>
              Seu Diário de Histórias
            </h2>
            <p style={{ color: "var(--brown-chocolate)", fontSize: "1.1rem" }}>
              Selecione uma história na barra lateral ou crie seu primeiro projeto de livro!
            </p>

            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" }}>
              <Link to="/" className="btn-outline">
                🏠 Voltar para o Home
              </Link>
              <Link to="/create" className="btn-primary">
                ✨ Criar Nova História
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* MODAL DE COMPARTILHAMENTO */}
      {shareStoryTitle && (
        <ShareModal
          title={shareStoryTitle}
          onClose={() => setShareStoryTitle(null)}
        />
      )}
    </BookLayout>
  );
}
