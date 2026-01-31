# repo_ingestion.py
# Service for cloning a GitHub repo and listing source files
import os
import subprocess
import shutil
import stat
import tempfile
from contextlib import contextmanager
from typing import List

IGNORED_FOLDERS = {"node_modules", ".git", "build", "dist", "venv"}
SOURCE_FILE_EXTENSIONS = {".py", ".js", ".ts", ".java", ".go", ".cpp", ".c", ".cs", ".rb", ".php"}

class RepoIngestionService:
    def __init__(self, repos_dir: str = "repos"):
        self.repos_dir = repos_dir
        os.makedirs(self.repos_dir, exist_ok=True)

    def _handle_remove_readonly(self, func, path, exc_info):
        exc = exc_info[1]
        if isinstance(exc, PermissionError):
            os.chmod(path, stat.S_IWRITE)
            func(path)
        else:
            raise exc

    def _safe_rmtree(self, path: str) -> None:
        if os.path.exists(path):
            shutil.rmtree(path, onerror=self._handle_remove_readonly)

    @contextmanager
    def _temp_workspace(self):
        workspace = tempfile.mkdtemp(prefix="repo_", dir=self.repos_dir)
        try:
            yield workspace
        finally:
            self._safe_rmtree(workspace)

    def clone_repo(self, repo_url: str, dest_dir: str) -> str:
        """
        Clones the given GitHub repo URL into dest_dir.
        Returns the local path to the cloned repo.
        """
        repo_name = repo_url.rstrip("/").split("/")[-1].replace('.git', '')
        local_path = os.path.join(dest_dir, repo_name)
        if os.path.exists(local_path):
            self._safe_rmtree(local_path)
        subprocess.run(["git", "clone", repo_url, local_path], check=True)
        return local_path

    def list_source_files(self, repo_path: str) -> List[str]:
        """
        Recursively scans repo_path and returns a list of relevant source code files.
        """
        relevant_files = []
        for root, dirs, files in os.walk(repo_path, onerror=lambda _e: None):
            # Remove ignored folders from traversal
            dirs[:] = [d for d in dirs if d not in IGNORED_FOLDERS]
            for file in files:
                ext = os.path.splitext(file)[1]
                if ext in SOURCE_FILE_EXTENSIONS:
                    relevant_files.append(os.path.join(root, file))
        return relevant_files

    def ingest_repo(self, repo_url: str) -> List[str]:
        """
        Clones the repo into a temporary workspace and returns a list of relevant source code files.
        The workspace is deleted after analysis.
        """
        with self._temp_workspace() as workspace:
            repo_path = self.clone_repo(repo_url, workspace)
            return self.list_source_files(repo_path)
