import axios from "axios";

/**
 * Calls your Python Flask backend instead of Azure directly.
 */
export async function callSecureApi(prompt, model = "gpt-4o") {
  try {
    const res = await axios.post(
      "http://127.0.0.1:5000/api/azureai",   // Python server endpoint
      {
        prompt,
        model,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Flask should return { success: true, data: "<model output>" }
    if (res.data?.data) return res.data.data;

    return {
      error: "Invalid response from backend",
      raw: res.data,
    };
  } catch (err) {
    console.error("callSecureApi error:", err);
    return {
      error: "Network/API error",
      details: err?.response?.data || err.message,
    };
  }
}
