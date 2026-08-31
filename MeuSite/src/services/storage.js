const CHAPTERS_STORAGE_KEY = "storybook_chapters";
const STORIES_STORAGE_KEY = "storybook_stories_list";
const LIKES_STORAGE_KEY = "storybook_likes_map";
const COMMENTS_STORAGE_KEY = "storybook_comments_map";

// Histórias padrão demonstrativas
const DEFAULT_STORIES = [
  {
    id: "story-1",
    title: "Meu Diário de Memórias",
    author: "Amanda",
    userId: "user-writer-1",
    description: "Um espaço aconchegante para guardar lembranças, pensamentos e sentimentos do dia a dia.",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "story-2",
    title: "O Conto das Estrelas",
    author: "Escritor Mágico",
    userId: "user-magic-writer",
    description: "Uma jornada inspiradora através dos segredos do universo e da noite estrelada.",
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop"
  }
];

// Capítulos padrão demonstrativos com Tags
const DEFAULT_CHAPTERS = [
  {
    id: 1724150000000,
    title: "Boas-vindas ao meu Diário",
    storyTitle: "Meu Diário de Memórias",
    author: "Amanda",
    userId: "user-writer-1",
    content: "Oi! Seja muito bem-vindo ao meu diário aconchegante! Aqui é o espaço perfeito onde guardo meus pensamentos, reflexões diárias, histórias e sonhos.\n\nUse o painel ao lado para navegar entre os capítulos, criar novas histórias e personalizar cada cantinho do seu livro com fotos e decorações fofas! ✨ ♡",
    date: "2026-08-20",
    tags: ["🏷️ Diário", "✨ Aconchegante", "🎀 Memórias"],
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 1724153600000,
    title: "Capítulo 1: O Início de uma Jornada",
    storyTitle: "O Conto das Estrelas",
    author: "Escritor Mágico",
    userId: "user-magic-writer",
    content: "Era uma tarde ensolarada e calma quando decidi começar este novo livro. O vento suave soprava pela janela trazendo o aroma de flores frescas e chá de camomila.\n\nCada página escrita é um passo a mais nessa jornada de imaginação e sentimentos guardados com muito carinho.",
    date: "2026-08-19",
    tags: ["🌸 Fantasia", "☕ Inspirado"],
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 1724157200000,
    title: "Capítulo 2: Segredos e Memórias",
    storyTitle: "O Conto das Estrelas",
    author: "Escritor Mágico",
    userId: "user-magic-writer",
    content: "As estrelas começaram a surgir no céu noturno. Em silêncio, anotei os pequenos detalhes que fizeram o dia de hoje tão especial. A música suave tocando ao fundo torna o momento ainda mais mágico.",
    date: "2026-08-18",
    tags: ["🌙 Mistério", "✨ Poesia"],
    image: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600&auto=format&fit=crop"
  }
];

/* GESTÃO DE HISTÓRIAS */

export function getStoriesList() {
  const data = localStorage.getItem(STORIES_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(DEFAULT_STORIES));
    return DEFAULT_STORIES;
  }
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_STORIES;
  } catch (e) {
    return DEFAULT_STORIES;
  }
}

export function saveStory(storyData, currentUser = null) {
  const stories = getStoriesList();
  const titleTrimmed = storyData.title?.trim() || "Minha Nova História";

  const existingIndex = stories.findIndex((s) => s.title.toLowerCase() === titleTrimmed.toLowerCase());

  const newStory = {
    id: existingIndex !== -1 ? stories[existingIndex].id : Date.now(),
    title: titleTrimmed,
    author: storyData.author?.trim() || (currentUser?.name ? currentUser.name : "Autor Anônimo"),
    userId: storyData.userId || currentUser?.id || (existingIndex !== -1 ? stories[existingIndex].userId : "user-writer-1"),
    description: storyData.description?.trim() || "Uma história especial escrita no diário.",
    coverImage: storyData.coverImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop",
    createdAt: new Date().toISOString().split("T")[0]
  };

  if (existingIndex !== -1) {
    stories[existingIndex] = newStory;
  } else {
    stories.unshift(newStory);
  }

  localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(stories));
  return newStory;
}

export function updateStoryDetails(oldTitle, updatedData) {
  const stories = getStoriesList();
  const index = stories.findIndex((s) => s.title === oldTitle);

  if (index !== -1) {
    const newTitle = updatedData.title?.trim() || oldTitle;
    stories[index] = { ...stories[index], ...updatedData, title: newTitle };
    localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(stories));

    if (oldTitle !== newTitle) {
      updateStoryTitleInChapters(oldTitle, newTitle);
    }
    return stories[index];
  }
  return null;
}

export function deleteStory(storyTitle) {
  const stories = getStoriesList();
  const filteredStories = stories.filter((s) => s.title !== storyTitle);
  localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(filteredStories));

  const chapters = getChapters();
  const filteredChapters = chapters.filter((c) => c.storyTitle !== storyTitle);
  localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(filteredChapters));

  return filteredStories;
}

/* GESTÃO DE CAPÍTULOS */

export function getChapters() {
  const data = localStorage.getItem(CHAPTERS_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(DEFAULT_CHAPTERS));
    return DEFAULT_CHAPTERS;
  }
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CHAPTERS;
  } catch (e) {
    return DEFAULT_CHAPTERS;
  }
}

export function saveChapter(chapter, currentUser = null) {
  const chapters = getChapters();
  const today = new Date().toISOString().split('T')[0];
  const storyTitle = chapter.storyTitle?.trim() || "Minha História";

  const storiesList = getStoriesList();
  const storyObj = storiesList.find((s) => s.title.toLowerCase() === storyTitle.toLowerCase());
  if (!storyObj) {
    saveStory({ title: storyTitle, author: chapter.author || currentUser?.name || "Autor do Diário", description: "História criada ao registrar capítulo." }, currentUser);
  }

  // Tratamento de Tags
  const formattedTags = Array.isArray(chapter.tags)
    ? chapter.tags
    : (chapter.mood ? [chapter.mood] : ["✨ Aconchegante"]);

  const authorName = chapter.author?.trim() || (currentUser?.name ? currentUser.name : (storyObj?.author || "Autor do Diário"));
  const authorUserId = chapter.userId || currentUser?.id || storyObj?.userId || "user-writer-1";

  const newChapter = {
    id: Date.now(),
    title: chapter.title || "Capítulo Sem Título",
    storyTitle: storyTitle,
    author: authorName,
    userId: authorUserId,
    content: chapter.content || "",
    date: chapter.date || today,
    tags: formattedTags,
    image: chapter.image || ""
  };

  chapters.unshift(newChapter);
  localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(chapters));
  return newChapter;
}

export function getChapterById(id) {
  const chapters = getChapters();
  return chapters.find((chapter) => String(chapter.id) === String(id));
}

export function updateChapter(id, updatedData) {
  const chapters = getChapters();
  const index = chapters.findIndex((chapter) => String(chapter.id) === String(id));

  if (index !== -1) {
    chapters[index] = { ...chapters[index], ...updatedData };
    localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(chapters));
    return chapters[index];
  }

  return null;
}

export function deleteChapter(id) {
  const chapters = getChapters();
  const filtered = chapters.filter((chapter) => String(chapter.id) !== String(id));
  localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(filtered));
  return filtered;
}

export function getStories() {
  const storiesList = getStoriesList();
  const chapters = getChapters();
  const storiesMap = {};

  storiesList.forEach((s) => {
    storiesMap[s.title] = [];
  });

  chapters.forEach((chapter) => {
    const storyTitle = chapter.storyTitle || "Minha História";
    if (!storiesMap[storyTitle]) {
      storiesMap[storyTitle] = [];
    }
    storiesMap[storyTitle].push(chapter);
  });

  return storiesMap;
}

export function getChaptersByStory(storyTitle) {
  const chapters = getChapters();
  return chapters.filter((chapter) => chapter.storyTitle === storyTitle);
}

function updateStoryTitleInChapters(oldTitle, newTitle) {
  const chapters = getChapters();
  const updatedChapters = chapters.map((chapter) => {
    if (chapter.storyTitle === oldTitle) {
      return { ...chapter, storyTitle: newTitle };
    }
    return chapter;
  });
  localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(updatedChapters));
}

export function updateStoryTitle(oldTitle, newTitle) {
  return updateStoryDetails(oldTitle, { title: newTitle });
}

/* CURTIDAS E RECADINHOS (SOCIAL FEATURES) */

export function getLikesMap() {
  const data = localStorage.getItem(LIKES_STORAGE_KEY);
  return data ? JSON.parse(data) : { "1724150000000": 12, "1724153600000": 8 };
}

export function getChapterLikes(chapterId) {
  const likesMap = getLikesMap();
  return likesMap[String(chapterId)] || 0;
}

export function toggleLikeChapter(chapterId) {
  const likesMap = getLikesMap();
  const key = String(chapterId);
  const current = likesMap[key] || 0;
  likesMap[key] = current + 1;
  localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likesMap));
  return likesMap[key];
}

export function getCommentsMap() {
  const data = localStorage.getItem(COMMENTS_STORAGE_KEY);
  return data ? JSON.parse(data) : {
    "1724150000000": [
      { id: 1, author: "Sofia", text: "Amei a primeira página do seu diário! Ficou muito aconchegante ♡", date: "2026-08-20" }
    ]
  };
}

export function getChapterComments(chapterId) {
  const map = getCommentsMap();
  return map[String(chapterId)] || [];
}

export function addCommentToChapter(chapterId, commentObj) {
  const map = getCommentsMap();
  const key = String(chapterId);
  if (!map[key]) {
    map[key] = [];
  }
  const newComment = {
    id: Date.now(),
    author: commentObj.author?.trim() || "Leitor Anônimo",
    text: commentObj.text?.trim() || "",
    date: new Date().toISOString().split("T")[0]
  };
  map[key].unshift(newComment);
  localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(map));
  return map[key];
}

/* EXPORTAR E IMPORTAR DADOS DO LIVRO */

export function exportAllData() {
  const stories = getStoriesList();
  const chapters = getChapters();
  const data = { stories, chapters, exportedAt: new Date().toISOString() };
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.chapters && Array.isArray(parsed.chapters)) {
      localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(parsed.chapters));
    }
    if (parsed.stories && Array.isArray(parsed.stories)) {
      localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(parsed.stories));
    }
    return true;
  } catch (e) {
    return false;
  }
}
