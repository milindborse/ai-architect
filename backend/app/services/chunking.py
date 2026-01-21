import os
from typing import List, Dict

EXTENSION_LANGUAGE_MAP = {
    ".py": "python",
    ".js": "javascript",
    ".ts": "typescript",
    ".java": "java",
    ".go": "go",
    ".cpp": "cpp",
    ".c": "c",
    ".cs": "csharp",
    ".rb": "ruby",
    ".php": "php",
}

DEFAULT_CHUNK_SIZE = 400  # tokens (approximate, can be characters)


def infer_language(file_path: str) -> str:
    ext = os.path.splitext(file_path)[1].lower()
    return EXTENSION_LANGUAGE_MAP.get(ext, "unknown")


def read_file_safe(file_path: str) -> str:
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    except UnicodeDecodeError:
        try:
            with open(file_path, "r", encoding="latin-1") as f:
                return f.read()
        except Exception:
            return ""
    except Exception:
        return ""


def chunk_code(code: str, chunk_size: int) -> List[str]:
    # For simplicity, treat chunk_size as number of characters
    return [code[i:i+chunk_size] for i in range(0, len(code), chunk_size)]


def chunk_files(file_paths: List[str], chunk_size: int = DEFAULT_CHUNK_SIZE) -> List[Dict]:
    chunks = []
    for file_path in file_paths:
        code = read_file_safe(file_path)
        if not code:
            continue
        language = infer_language(file_path)
        code_chunks = chunk_code(code, chunk_size)
        for idx, chunk in enumerate(code_chunks):
            chunks.append({
                "file_path": file_path,
                "language": language,
                "chunk_index": idx,
                "content": chunk
            })
    return chunks
