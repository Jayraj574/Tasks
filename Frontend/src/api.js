import { authHeader } from "./utils/auth";

const API_URL = "http://localhost:5000/api";

export async function signInAPI(email, password) {
  const res = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function signUpAPI(name, email, password) {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function getTasks() {
  const res = await fetch(`${API_URL}/dashboard`, {
    headers: { ...authHeader() },
  });
  return res.json();
}

export async function addTask(title, description = "") {
  const res = await fetch(`${API_URL}/dashboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify({ title, description })
  });
  return res.json();
}

export async function updateTask(id, title, description, completed) {
  const res = await fetch(`${API_URL}/dashboard/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify({ title, description, completed })
  });
  return res.json();
}

export async function deleteTask(id) {
  const res = await fetch(`${API_URL}/dashboard/${id}`, {
    method: "DELETE",
    headers: { ...authHeader() },
  });
  return res.json();
}



