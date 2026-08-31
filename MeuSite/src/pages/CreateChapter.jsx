import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getStoriesList, saveStory, saveChapter } from "../services/storage";
import { getCurrentUser, isWriter, canEditStory } from "../services/auth";

import "../styles/create.css";
import "../styles/global.css";

const PRESET_IMAGES = [
  { label: "Livro Aconchegante", url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop" },
  { label: "Flores & Chá", url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop" },
  { label: "Céu Estrelado", url: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600&auto=format&fit=crop" },
  { label: "Escrivaninha Vintage", url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600&auto=format&fit=crop" }
];

const SUGGESTED_TAGS = [
  "🏷️ Romance",
  "🏷️ Fantasia",
  "🏷️ Poesia",
  "🏷️ Aventura",
  "✨ Aconchegante",
  "🎀 Diário",
  "🌙 Mistério",
  "🌸 Reflexão",
  "💖 Memórias"
];

export default function CreateChapter() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [storiesList, setStoriesList] = useState(getStoriesList());

  const [activeTab, setActiveTab] = useState("chapter");

  // Estado para Formulário de Criar Nova História
  const [newStoryTitle, setNewStoryTitle] = useState("");
  const [newStoryAuthor, setNewStoryAuthor] = useState(currentUser?.name || "");
  const [newStoryDesc, setNewStoryDesc] = useState("");
  const [newStoryCover, setNewStoryCover] = useState(PRESET_IMAGES[0].url);

  // Estado para Formulário de Criar Capítulo
  const [selectedStoryTitle, setSelectedStoryTitle] = useState(storiesList[0]?.title || "Meu Diário de Memórias");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  
  // ESTADO DE TAGS (SELECIONADAS E DIGITADAS)
  const [tags, setTags] = useState(["✨ Aconchegante", "🎀 Diário"]);
  const [customTagInput, setCustomTagInput] = useState("");

  const [image, setImage] = useState(PRESET_IMAGES[0].url);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    if (user?.name && !newStoryAuthor) {
      setNewStoryAuthor(user.name);
    }
  }, []);

  const handleAddCustomTag = (e) => {
    if (e) e.preventDefault();
    if (!customTagInput.trim()) return;

    let formatted = customTagInput.trim();
    if (!formatted.startsWith("#") && !formatted.startsWith("🏷️")) {
      formatted = `🏷️ ${formatted}`;
    }

    if (!tags.includes(formatted)) {
      setTags([...tags, formatted]);
    }
    setCustomTagInput("");
  };

  const handleToggleSuggestedTag = (suggested) => {
    if (tags.includes(suggested)) {
      setTags(tags.filter((t) => t !== suggested));
    } else {
      setTags([...tags, suggested]);
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  function handleSaveStory(e) {
    if (e) e.preventDefault();
    if (!isWriter(currentUser)) {
      alert("Você precisa se inscrever como escritor para publicar histórias! 🌸");
      navigate("/become-writer");
      return;
    }
    if (!newStoryTitle.trim()) {
      return alert("Por favor, informe o título da história! ✨");
    }

    const authorName = newStoryAuthor.trim() || currentUser?.name || "Autor Anônimo";
    const savedStory = saveStory({
      title: newStoryTitle.trim(),
      author: authorName,
      userId: currentUser?.id,
      description: newStoryDesc.trim() || "Uma história incrível criada no PipobookPipo.",
      coverImage: newStoryCover
    }, currentUser);

    const updatedList = getStoriesList();
    setStoriesList(updatedList);
    setSelectedStoryTitle(savedStory.title);

    setNewStoryTitle("");
    setNewStoryDesc("");

    alert(`História "${savedStory.title}" criada com sucesso! 📚✨`);
    setActiveTab("chapter");
  }

  function handleSaveChapter() {
    if (!isWriter(currentUser)) {
      alert("Você precisa se inscrever como escritor para publicar capítulos! 🌸");
      navigate("/become-writer");
      return;
    }
    if (!title.trim() || !content.trim()) {
      return alert("Por favor, preencha o título e o conteúdo do capítulo! ✨");
    }

    const newChapter = saveChapter({
      title: title.trim(),
      storyTitle: selectedStoryTitle,
      author: currentUser?.name || "Autor",
      userId: currentUser?.id,
      content,
      date,
      tags: tags.length > 0 ? tags : ["✨ Aconchegante"],
      image
    }, currentUser);

    navigate(`/chapter/${newChapter.id}`);
  }

  // SE O USUÁRIO FOR LEITOR, MOSTRAR TELA DE CONVITE PARA SE TORNAR ESCRITOR
  if (!isWriter(currentUser)) {
    return (
      <div className="create-page">
        <div className="create-container" style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: "3rem" }}>📖🔒</span>
          <h2 style={{ fontSize: "2rem", color: "var(--jacarta)", margin: "10px 0" }}>
            Apenas Escritores Podem Criar Histórias
          </h2>
          <p style={{ color: "var(--brown-chocolate)", fontSize: "1.1rem", maxWidth: "550px", margin: "0 auto 25px auto" }}>
            Você está cadastrado como <strong>Leitor</strong>. Para escrever seus próprios livros, criar capítulos e publicar no diário, torne-se um Escritor gratuitamente!
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/" className="btn-outline">
              ← Voltar ao Início
            </Link>
            <Link to="/become-writer" className="btn-primary" style={{ padding: "12px 24px" }}>
              ✨ Quero me Tornar um Escritor!
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-page">
      <div className="create-container">
        {/* CABEÇALHO DO CRIADOR */}
        <header className="create-header">
          <div className="create-header-title" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img src="/pipo-logo.png" alt="Pipo Logo" style={{ height: "48px", objectFit: "contain" }} />
            <div>
              <h1 style={{ margin: 0, fontSize: "1.8rem", lineHeight: "1" }}>Pipo Studio</h1>
              <span style={{ fontSize: "0.78rem", color: "var(--middle-purple)", fontWeight: "600" }}>PipobookPipo</span>
            </div>
          </div>

          <div className="create-actions">
            <Link to="/stories" className="btn-secondary">
              📚 Ver Minhas Histórias
            </Link>
            <Link to="/" className="btn-outline">
              🏠 Início
            </Link>
          </div>
        </header>

        {/* NAVEGAÇÃO ENTRE CRIAR HISTÓRIA VS CRIAR CAPÍTULO */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "25px", borderBottom: "2px solid #E8D3DF", paddingBottom: "10px" }}>
          <button
            type="button"
            className={`btn ${activeTab === "chapter" ? "btn-primary" : "btn-outline"}`}
            onClick={() => setActiveTab("chapter")}
            style={{ borderRadius: "20px" }}
          >
            📝 Escrever Novo Capítulo
          </button>

          <button
            type="button"
            className={`btn ${activeTab === "story" ? "btn-primary" : "btn-outline"}`}
            onClick={() => setActiveTab("story")}
            style={{ borderRadius: "20px" }}
          >
            📖 Criar Nova História / Livro
          </button>
        </div>

        {/* ABA 1: CRIAR NOVA HISTÓRIA / LIVRO */}
        {activeTab === "story" && (
          <div style={{ background: "#FFF8FA", border: "2px solid var(--middle-purple)", borderRadius: "22px", padding: "30px", boxShadow: "0 8px 20px rgba(209, 131, 169, 0.15)" }}>
            <div style={{ marginBottom: "20px" }}>
              <span className="script-font" style={{ fontSize: "1.6rem", color: "var(--middle-purple)" }}>
                novo projeto literário em PipobookPipo
              </span>
              <h2 style={{ fontSize: "1.8rem", color: "var(--jacarta)", margin: 0 }}>
                ✨ Criar Minha Nova História no Pipo
              </h2>
              <p style={{ color: "var(--old-lavender)", fontSize: "0.95rem" }}>
                Cadastre um novo livro ou projeto para organizar seus capítulos e memórias. Qualquer pessoa pode escrever!
              </p>
            </div>

            <form onSubmit={handleSaveStory} style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "25px" }}>
              <div className="form-main">
                <div className="form-group">
                  <label>📖 Título da História / Livro:</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ex: O Diário de Pipo, As Crônicas de Verão..."
                    value={newStoryTitle}
                    onChange={(e) => setNewStoryTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>👤 Autor(a) / Pseudônimo:</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Seu nome ou pseudônimo de escritor(a)..."
                    value={newStoryAuthor}
                    onChange={(e) => setNewStoryAuthor(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>📜 Sinopse / Descrição da História:</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Sobre o que é esta história? Escreva uma breve sinopse ou introdução..."
                    value={newStoryDesc}
                    onChange={(e) => setNewStoryDesc(e.target.value)}
                    style={{ minHeight: "160px" }}
                  />
                </div>
              </div>

              <aside className="form-sidebar-panel">
                <div className="form-group">
                  <h3 className="panel-section-title">🖼️ Capa da História</h3>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="URL da capa (http...)"
                    value={newStoryCover}
                    onChange={(e) => setNewStoryCover(e.target.value)}
                    style={{ fontSize: "0.85rem", padding: "8px 10px", marginBottom: "10px" }}
                  />

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
                    {PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        className="mood-btn"
                        style={{ fontSize: "0.75rem", padding: "4px 8px" }}
                        onClick={() => setNewStoryCover(preset.url)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {newStoryCover && (
                    <div className="photo-frame-preview">
                      <div className="photo-tape" />
                      <img src={newStoryCover} alt="Capa da História" onError={(e) => { e.target.style.display = 'none'; }} />
                    </div>
                  )}
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: "auto", padding: "14px" }}>
                  💾 Salvar Nova História no Pipo
                </button>
              </aside>
            </form>
          </div>
        )}

        {/* ABA 2: CRIAR NOVO CAPÍTULO */}
        {activeTab === "chapter" && (
          <main className="create-form-grid">
            <section className="form-main">
              <div className="form-group">
                <label>📖 Escolha a História / Livro pertencente:</label>
                <div style={{ display: "flex", gap: "10px" }}>
                  <select
                    className="form-select"
                    value={selectedStoryTitle}
                    onChange={(e) => setSelectedStoryTitle(e.target.value)}
                  >
                    {storiesList.map((st) => (
                      <option key={st.id || st.title} value={st.title}>
                        {st.title} {st.author ? `(por ${st.author})` : ""}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setActiveTab("story")}
                    title="Criar outra história"
                  >
                    + Criar Outra História
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>📝 Título do Capítulo:</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ex: Capítulo 1: Um Novo Começo..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>✍️ Escreva suas memórias / capítulo:</label>
                <textarea
                  className="form-textarea"
                  placeholder="Era uma vez... Escreva aqui o seu capítulo..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </section>

            <aside className="form-sidebar-panel">
              <div className="form-group">
                <h3 className="panel-section-title">📅 Data do Registro</h3>
                <input
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              {/* ESPAÇO DE TAGS / ETIQUETAS DO CAPÍTULO */}
              <div className="form-group">
                <h3 className="panel-section-title">🏷️ Tags & Etiquetas do Capítulo</h3>
                
                {/* TAGS SELECCIONADAS */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                  {tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "var(--middle-purple)",
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "0.8rem",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      {t}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(t)}
                        style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: "0.85rem", padding: 0 }}
                      >
                        ✖
                      </button>
                    </span>
                  ))}
                </div>

                {/* DIGITAR TAG PERSONALIZADA */}
                <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Digite uma tag (ex: #Romance)..."
                    value={customTagInput}
                    onChange={(e) => setCustomTagInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddCustomTag(e); }}
                    style={{ fontSize: "0.85rem", padding: "6px 10px" }}
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleAddCustomTag}
                    style={{ fontSize: "0.8rem", padding: "6px 10px", flexShrink: 0 }}
                  >
                    + Add
                  </button>
                </div>

                {/* SUGESTÕES DE TAGS */}
                <label style={{ fontSize: "0.8rem", color: "var(--old-lavender)", marginBottom: "6px", display: "block" }}>
                  Sugestões populares (clique para escolher):
                </label>
                <div className="mood-selector">
                  {SUGGESTED_TAGS.map((sug) => {
                    const isSelected = tags.includes(sug);
                    return (
                      <button
                        key={sug}
                        type="button"
                        className={`mood-btn ${isSelected ? "selected" : ""}`}
                        onClick={() => handleToggleSuggestedTag(sug)}
                        style={{ fontSize: "0.78rem", padding: "4px 8px" }}
                      >
                        {sug}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <h3 className="panel-section-title">🖼️ Moldura da Imagem</h3>
                <input
                  type="text"
                  className="form-input"
                  placeholder="URL da imagem (http...)"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  style={{ fontSize: "0.85rem", padding: "8px 10px", marginBottom: "10px" }}
                />

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="mood-btn"
                      style={{ fontSize: "0.75rem", padding: "4px 8px" }}
                      onClick={() => setImage(preset.url)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {image && (
                  <div className="photo-frame-preview">
                    <div className="photo-tape" />
                    <img src={image} alt="Preview da moldura" onError={(e) => { e.target.style.display = 'none'; }} />
                  </div>
                )}
              </div>

              <button type="button" className="btn-primary" onClick={handleSaveChapter} style={{ marginTop: "auto", padding: "14px" }}>
                💾 Salvar e Publicar no Pipo
              </button>
            </aside>
          </main>
        )}
      </div>
    </div>
  );
}