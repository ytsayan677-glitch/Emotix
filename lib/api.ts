const API_URL = "http://localhost:8000"

export async function predictEmotion(text: string) {
  const response = await fetch(
    `${API_URL}/predict`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
      }),
    }
  )

  return response.json()
}