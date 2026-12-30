import { ref } from "vue";

interface User {
  name: string;
  email: string;
  role: "customer" | "staff" | "admin";
}

export const user = ref<User | null>(null); // who is logged in; null means nobody

const getToken = () =>
  localStorage.getItem("token") ?? sessionStorage.getItem("token"); // look in both places

function clearSession() {
  // forget the login
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
  user.value = null;
}

async function send(path: string, method = "GET", body?: object) {
  // used by every request below
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`; // proves who you are

  const response = await fetch(`${import.meta.env.VITE_API_URL}/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined, // turn the object into text
  });
  const data = await response.json();
  if (!response.ok) {
    if (response.status === 401) clearSession(); // token expired or invalid
    throw new Error(data.message); // Laravel's error text
  }
  return data;
}

export async function login(
  email: string,
  password: string,
  remember: boolean,
) {
  const data = await send("login", "POST", { email, password });
  clearSession();
  const storage = remember ? localStorage : sessionStorage; // localStorage survives closing the browser
  storage.setItem("token", data.token);
  user.value = data.user;
}

export async function register(form: object) {
  const data = await send("register", "POST", form);
  clearSession();
  sessionStorage.setItem("token", data.token);
  user.value = data.user;
}

export async function loadUser() {
  // after a refresh, ask who the token belongs to
  if (!getToken()) return; // nobody logged in
  try {
    user.value = (await send("me")).user;
  } catch {
    /* stay logged out */
  }
}

export async function logout() {
  try {
    await send("logout", "POST");
  } finally {
    // delete the token on the server
    clearSession();
  } // and here, even if that failed
}
