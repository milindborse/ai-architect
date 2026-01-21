import sys
from unittest.mock import MagicMock, patch
import numpy as np

# --------------------------------------------------
# MOCK faiss BEFORE importing VectorStore
# --------------------------------------------------
mock_faiss = MagicMock()

class MockIndex:
    def __init__(self, dim):
        self.dim = dim
        self.vectors = []

    def add(self, arr):
        self.vectors.extend(arr)

    def search(self, query, top_k):
        # return fake distances and indices
        return (
            np.zeros((1, top_k)),
            np.array([[0] * top_k])
        )

mock_faiss.IndexFlatL2 = MockIndex
sys.modules["faiss"] = mock_faiss

# --------------------------------------------------
# NOW import VectorStore safely
# --------------------------------------------------
from app.services.vector_store import VectorStore


# --------------------------------------------------
# MOCK embedding generation
# --------------------------------------------------
def fake_embedding(text: str):
    return np.ones(384, dtype=np.float32)


# --------------------------------------------------
# TESTS
# --------------------------------------------------

@patch("app.services.vector_store.generate_embedding", side_effect=fake_embedding)
def test_vector_store_initialization(mock_embed):
    store = VectorStore(dim=384)

    assert store.dim == 384
    assert store.index is not None
    assert store.chunks == []


@patch("app.services.vector_store.generate_embedding", side_effect=fake_embedding)
def test_add_chunks(mock_embed):
    store = VectorStore(dim=384)

    chunks = [
        {"content": "print('hello')", "file_path": "a.py"},
        {"content": "console.log('hi')", "file_path": "b.js"},
    ]

    store.add_chunks(chunks)

    assert len(store.chunks) == 2
    assert len(store.index.vectors) == 2


@patch("app.services.vector_store.generate_embedding", side_effect=fake_embedding)
def test_search_returns_results(mock_embed):
    store = VectorStore(dim=384)

    chunks = [
        {"content": "def foo(): pass", "file_path": "a.py"},
        {"content": "function bar() {}", "file_path": "b.js"},
    ]

    store.add_chunks(chunks)

    results = store.search("foo")

    assert isinstance(results, list)
    assert len(results) > 0
    assert "content" in results[0]
