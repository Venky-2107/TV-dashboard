const BASE_URL = "https://api.tvmaze.com";

/**
 * Generic fetch helper with error handling
 */
export async function request(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    // handle HTTP errors (404, 500, etc.)
    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error; // let composables handle UI reaction
  }
}
