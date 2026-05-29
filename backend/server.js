import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

//  env variables ///
const AZURE_OPENAI_ENDPOINT = "your_endpoint";
const AZURE_OPENAI_API_KEY = "your_key";
const EMBEDDING_MODEL = "text-embedding-ada-002";
const CHAT_MODEL = "your - chat - deployment";

const AZURE_SEARCH_ENDPOINT = "your_search_endpoint";
const AZURE_SEARCH_KEY = "your_search_key";
const AZURE_SEARCH_INDEX = "your_index_name";

// -----------------------------
// 1️⃣ Generate Embedding
// -----------------------------
async function generateEmbedding(text) {
  const url = `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.EMBEDDING_MODEL}/embeddings?api-version=2024-08-01-preview`;

  const response = await axios.post(
    url,
    { input: text },
    {
      headers: {
        "api-key": process.env.AZURE_OPENAI_API_KEY,
      },
    },
  );

  return response.data.data[0].embedding;
}

// -----------------------------
// 2️⃣ Vector + Hybrid Search
// -----------------------------
async function searchAzureIndex(query, embedding) {
  const url = `${process.env.AZURE_SEARCH_ENDPOINT}/indexes/${process.env.AZURE_SEARCH_INDEX}/docs/search?api-version=2024-07-01`;

  const response = await axios.post(
    url,
    {
      search: query, // keyword search
      vectorQueries: [
        {
          kind: "vector",
          vector: embedding,
          fields: "text_vector",
          k: 5,
        },
      ],
      top: 5,
    },
    {
      headers: {
        "api-key": process.env.AZURE_SEARCH_KEY,
        "Content-Type": "application/json",
      },
    },
  );

  return response.data.value || [];
}

// -----------------------------
// 3️⃣ Generate Final Answer
// -----------------------------
async function generateAnswer(query, context) {
  const url = `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.CHAT_MODEL}/chat/completions?api-version=2024-08-01-preview`;

  const response = await axios.post(
    url,
    {
      messages: [
        {
          role: "system",
          content:
            "You are an AI assistant. Use only the provided context to answer. If unsure, say 'I don't know'.",
        },
        {
          role: "user",
          content: `Question: ${query}\n\nContext:\n${context}`,
        },
      ],
      temperature: 0.2,
      max_tokens: 300,
    },
    {
      headers: {
        "api-key": process.env.AZURE_OPENAI_API_KEY,
      },
    },
  );

  return response.data.choices[0].message.content;
}

// -----------------------------
// 4️⃣ API Route
// -----------------------------
app.post("/api/query", async (req, res) => {
  try {
    const { query } = req.body;

    const embedding = await generateEmbedding(query);

    const docs = await searchAzureIndex(query, embedding);

    // IMPORTANT: use correct field name (chunk)
    const context = docs.map((d) => d.chunk).join("\n\n");

    const answer = await generateAnswer(query, context);

    res.json({ answer });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
