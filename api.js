const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

export async function sendOrder(data) {
  const res = await fetch(`${API_URL}/order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}
