
from fastapi import FastAPI
from jobfeed.feed import load, search
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Beep Job Search API",
    description="Search fresher-friendly job opportunities",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

jobs = load()


@app.get("/")
def home():
    return {
        "message": "Welcome to Beep Job Search API",
        "total_jobs": len(jobs)
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/jobs")
def get_jobs(
    city: str = None,
    q: str = None,
    fresher_only: bool = True
):
    results = search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only
    )

    return {
        "total": len(results),
        "filters": {
            "city": city,
            "role": q,
            "fresher_only": fresher_only
        },
        "jobs": results
    }

