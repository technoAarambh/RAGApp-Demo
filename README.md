# 🚀 Full RAG Application Using Azure AI

This project demonstrates a complete **RAG (Retrieval-Augmented Generation)** application using:

- React Frontend
- Node.js Backend
- Azure OpenAI
- Azure AI Search
- Vector Search + Hybrid Search
- PDF-based knowledge retrieval

The application allows users to ask questions from uploaded documents such as HR policies, travel guidelines, admin documents, FAQs, and more.

---

# 📌 What is RAG?

RAG (Retrieval-Augmented Generation) is a GenAI architecture where:

1. Relevant information is retrieved from external documents
2. The retrieved context is passed to the LLM
3. The LLM generates accurate and grounded answers

This helps reduce hallucinations and enables AI to work with private organizational data.

---

# 🏗️ Architecture

```text
React Frontend
      ↓
Node.js Backend API
      ↓
Azure OpenAI Embedding Model
      ↓
Azure AI Search (Vector + Hybrid Search)
      ↓
Relevant Chunks Retrieved
      ↓
Azure OpenAI Chat Completion
      ↓
Final AI Answer
```
