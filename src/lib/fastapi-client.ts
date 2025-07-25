const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL;

export interface FastAPIResponse {
  answer: string;
  matches: any[];
  metadata: {
    storage_mode: string;
    embedding_source: string;
    matches_source: string;
    llm_model: string | null;
    duration_seconds: number;
  };
}

export async function askFastAPI(message: string): Promise<string> {
  try {
    const response = await fetch(`${FASTAPI_BASE_URL}/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.FASTAPI_AUTH_KEY!,
      },
      body: JSON.stringify({ question: message }),
    });

    if (!response.ok) {
      throw new Error(`FastAPI responded with status: ${response.status}`);
    }

    const data: FastAPIResponse = await response.json();

    // Assuming success if no error and answer is present
    if (!data.answer) {
      throw new Error("FastAPI returned no answer");
    }

    return data.answer;
  } catch (error) {
    console.error("FastAPI request failed:", error);
    throw new Error("Failed to get response from AI service");
  }
}
