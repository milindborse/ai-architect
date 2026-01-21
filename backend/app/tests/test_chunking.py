import os
import tempfile

from app.services.chunking import (
    infer_language,
    read_file_safe,
    chunk_code,
    chunk_files,
    DEFAULT_CHUNK_SIZE,
)


def test_infer_language_known_extensions():
    assert infer_language("test.py") == "python"
    assert infer_language("index.js") == "javascript"
    assert infer_language("Main.java") == "java"


def test_infer_language_unknown_extension():
    assert infer_language("file.xyz") == "unknown"
    assert infer_language("README") == "unknown"


def test_chunk_code_basic():
    code = "abcdefghijklmnopqrstuvwxyz"
    chunks = chunk_code(code, chunk_size=5)

    assert chunks == ["abcde", "fghij", "klmno", "pqrst", "uvwxy", "z"]


def test_chunk_code_exact_multiple():
    code = "abcdefghij"  # length 10
    chunks = chunk_code(code, chunk_size=5)

    assert len(chunks) == 2
    assert chunks[0] == "abcde"
    assert chunks[1] == "fghij"


def test_read_file_safe_utf8():
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", delete=False) as f:
        f.write("hello world")
        path = f.name

    try:
        content = read_file_safe(path)
        assert content == "hello world"
    finally:
        os.remove(path)


def test_read_file_safe_missing_file():
    content = read_file_safe("non_existent_file.txt")
    assert content == ""


def test_chunk_files_single_file():
    with tempfile.NamedTemporaryFile(mode="w", suffix=".py", delete=False) as f:
        f.write("print('hello world')")
        path = f.name

    try:
        chunks = chunk_files([path], chunk_size=10)

        assert len(chunks) > 0
        assert chunks[0]["file_path"] == path
        assert chunks[0]["language"] == "python"
        assert chunks[0]["chunk_index"] == 0
        assert "content" in chunks[0]
    finally:
        os.remove(path)


def test_chunk_files_multiple_files():
    files = []

    try:
        for ext in [".py", ".js"]:
            f = tempfile.NamedTemporaryFile(mode="w", suffix=ext, delete=False)
            f.write("a" * 50)
            f.close()
            files.append(f.name)

        chunks = chunk_files(files, chunk_size=20)

        # 50 chars -> 3 chunks per file
        assert len(chunks) == 6

        languages = {chunk["language"] for chunk in chunks}
        assert languages == {"python", "javascript"}

    finally:
        for f in files:
            os.remove(f)


def test_chunk_files_empty_file_is_skipped():
    with tempfile.NamedTemporaryFile(mode="w", suffix=".py", delete=False) as f:
        path = f.name

    try:
        chunks = chunk_files([path])
        assert chunks == []
    finally:
        os.remove(path)
