import type { ApiUser } from "../types/api";
import type { User } from "../types/user";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch users");
  const data: ApiUser[] = await res.json();
  return data.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: "User",
    status: "Active",
  }));
}

export async function addUser(newUser: User): Promise<User> {
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(newUser),
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Failed to add user");
  const data: ApiUser = await res.json();
  return { ...newUser, id: data.id || Math.floor(Math.random() * 1000) };
}
