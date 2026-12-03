import type { Message } from "@/types/message";

const baseUrl = import.meta.env.PROD ? "https://mini-message-board-ncqr.onrender.com" : "";
const url = `${baseUrl}/api/messages`;

export async function fetchMessages(): Promise<Message[]> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Messages request failed with the status code ${response.status}`);
  }

  return response.json();
}

export async function createMessage(username: string, text: string): Promise<Message> {
  const requestInit: RequestInit = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, text })
  };

  const response = await fetch(url, requestInit);

  if (!response.ok) {
    throw new Error(`Message creation request failed with the status code ${response.status}`);
  }

  return response.json();
}
