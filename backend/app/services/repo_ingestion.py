# repo_ingestion.py
# Service for cloning a GitHub repo and listing source files
import os
import subprocess
import shutil
from typing import List

IGNORED_FOLDERS = {"node_modules", ".git", "build", "dist", "venv"}
SOURCE_FILE_EXTENSIONS = {".py", ".js", ".ts", ".java", ".go", ".cpp", ".c", ".cs", ".rb", ".php"}

class RepoIngestionService:
    def __init__(self, repos_dir: str = "repos"):
        self.repos_dir = repos_dir
        os.makedirs(self.repos_dir, exist_ok=True)

    def clone_repo(self, repo_url: str) -> str:
        """
        Clones the given GitHub repo URL into repos_dir.
        Returns the local path to the cloned repo.
        """
        repo_name = repo_url.rstrip("/").split("/")[-1].replace('.git', '')
        local_path = os.path.join(self.repos_dir, repo_name)
        if os.path.exists(local_path):
            shutil.rmtree(local_path)
        subprocess.run(["git", "clone", repo_url, local_path], check=True)
        return local_path

    def list_source_files(self, repo_path: str) -> List[str]:
        """
        Recursively scans repo_path and returns a list of relevant source code files.
        """
        relevant_files = []
        for root, dirs, files in os.walk(repo_path):
            # Remove ignored folders from traversal
            dirs[:] = [d for d in dirs if d not in IGNORED_FOLDERS]
            for file in files:
                ext = os.path.splitext(file)[1]
                if ext in SOURCE_FILE_EXTENSIONS:
                    relevant_files.append(os.path.join(root, file))
        return relevant_files

    def ingest_repo(self, repo_url: str) -> List[str]:
        """
        Clones the repo and returns a list of relevant source code files.
        """
        repo_path = self.clone_repo(repo_url)
        return self.list_source_files(repo_path)
