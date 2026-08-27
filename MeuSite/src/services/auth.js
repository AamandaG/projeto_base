const AUTH_USER_KEY = "storybook_current_user";
const USERS_LIST_KEY = "storybook_users_list";

const DEFAULT_USERS = [
  {
    id: "user-writer-1",
    name: "Amanda",
    email: "escritor@diario.com",
    password: "123",
    role: "writer", // "writer" | "reader"
    bio: "Escritora apaixonada por criar histórias aconchegantes."
  },
  {
    id: "user-reader-1",
    name: "Sofia Leitora",
    email: "leitor@diario.com",
    password: "123",
    role: "reader",
    bio: "Adoro ler novos livros e deixar recadinhos."
  }
];

export function getUsersList() {
  const data = localStorage.getItem(USERS_LIST_KEY);
  if (!data) {
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS;
  } catch (e) {
    return DEFAULT_USERS;
  }
}

export function getCurrentUser() {
  const data = localStorage.getItem(AUTH_USER_KEY);
  if (!data) {
    // Usuário padrão inicial como Escritor Amanda
    const defaultUser = DEFAULT_USERS[0];
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(defaultUser));
    return defaultUser;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_USERS[0];
  }
}

export function registerUser({ name, email, password, role }) {
  const users = getUsersList();
  const existing = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

  if (existing) {
    throw new Error("Este e-mail já está cadastrado!");
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name.trim() || "Usuário",
    email: email.trim().toLowerCase(),
    password: password,
    role: role || "reader", // por padrão leitor
    bio: role === "writer" ? "Escritor do Storybook Diary ✨" : "Leitor apaixonado por histórias 📖"
  };

  users.push(newUser);
  localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newUser));
  return newUser;
}

export function loginUser(email, password) {
  const users = getUsersList();
  const found = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!found) {
    throw new Error("E-mail ou senha incorretos.");
  }

  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(found));
  return found;
}

export function upgradeToWriter() {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const updatedUser = { ...currentUser, role: "writer" };
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updatedUser));

  // Atualizar também na lista geral
  const users = getUsersList();
  const index = users.findIndex((u) => u.id === currentUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
  }

  return updatedUser;
}

export function logoutUser() {
  localStorage.removeItem(AUTH_USER_KEY);
}
