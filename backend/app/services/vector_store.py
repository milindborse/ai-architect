import os
from typing import List, Dict, Any

import faiss
import numpy as np
from dotenv import load_dotenv
from openai import OpenAI

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
load_dotenv(os.path.join(BASE_DIR, ".env"))

def get_openai_api_key() -> str:
	key = os.getenv("OPENAI_API_KEY")
	if not key:
		raise ValueError("OPENAI_API_KEY not found in environment variables.")
	return key

def generate_embedding(text: str) -> np.ndarray:
	"""
	Abstracted embedding generation using OpenAI API.
	Returns a numpy array.
	"""
	client = OpenAI(api_key=get_openai_api_key())
	response = client.embeddings.create(
		input=text,
		model="text-embedding-3-small",
	)
	embedding = response.data[0].embedding
	return np.array(embedding, dtype=np.float32)

class VectorStore:
	def __init__(self, dim: int):
		self.dim = dim
		self.index = faiss.IndexFlatL2(dim)
		self.chunks: List[Dict[str, Any]] = []

	def add_chunks(self, chunks: List[Dict]) -> None:
		"""
		Accepts code chunks with metadata, generates embeddings, and adds to FAISS index.
		"""
		embeddings = []
		for chunk in chunks:
			emb = generate_embedding(chunk["content"])
			embeddings.append(emb)
			self.chunks.append(chunk)
		if embeddings:
			arr = np.vstack(embeddings)
			self.index.add(arr)

	def search(self, query: str, top_k: int = 5) -> List[Dict]:
		"""
		Returns top-k relevant chunks with metadata for a query string.
		"""
		query_emb = generate_embedding(query).reshape(1, -1)
		D, I = self.index.search(query_emb, top_k)
		results = []
		for idx in I[0]:
			if 0 <= idx < len(self.chunks):
				results.append(self.chunks[idx])
		return results
