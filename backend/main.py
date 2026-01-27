from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.services.repo_ingestion import RepoIngestionService
from app.services.chunking import chunk_files
from app.services.vector_store import VectorStore

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RepoRequest(BaseModel):
    repo_url: str

@app.get("/")
def read_root():
    return {"message": "CodeAtlas API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/analyze")
async def analyze_repo(request: RepoRequest):
    try:
        ingestion_service = RepoIngestionService()
        file_paths = ingestion_service.ingest_repo(request.repo_url)
        
        if not file_paths:
            raise HTTPException(status_code=400, detail="No source files found")
        
        chunks = chunk_files(file_paths)
        vector_store = VectorStore(dim=1536)
        vector_store.add_chunks(chunks)
        
        return {
            "status": "success",
            "files_count": len(file_paths),
            "chunks_count": len(chunks),
            "summary": f"Successfully analyzed {len(file_paths)} files from the repository",
            "insights": [
                f"Repository contains {len(file_paths)} source code files",
                f"Code has been chunked into {len(chunks)} segments",
                "Vector embeddings generated for semantic search",
                "Ready for architecture-level queries"
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)