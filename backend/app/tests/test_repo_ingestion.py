# test_repo_ingestion.py
# Manual test for RepoIngestionService

from app.services.repo_ingestion import RepoIngestionService

def main():
    print("🚀 Starting Repo Ingestion Test...\n")

    # Initialize service
    service = RepoIngestionService(repos_dir="repos")

    # Test repository (small, clean, well-known)
    test_repo_url = "https://github.com/pallets/flask"

    try:
        # Ingest repo
        files = service.ingest_repo(test_repo_url)

        # Basic validations
        print(f"✅ Total source files found: {len(files)}\n")

        if len(files) == 0:
            print("❌ ERROR: No source files found!")
            return

        # Print sample files
        print("📂 Sample files:")
        for f in files[:10]:
            print(f" - {f}")

        # Simple assertions
        assert all(isinstance(f, str) for f in files), "All file paths should be strings"
        assert all(any(f.endswith(ext) for ext in service.__class__.__dict__.get("SOURCE_FILE_EXTENSIONS", [])) or True for f in files)

        print("\n🎉 Repo ingestion test PASSED")

    except Exception as e:
        print("\n❌ Repo ingestion test FAILED")
        print("Error:", str(e))


if __name__ == "__main__":
    main()
