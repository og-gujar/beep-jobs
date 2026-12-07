# Notes

1. The original tests exposed issues in city normalization, experience parsing, and duplicate-job handling.
2. Fixed all three issues in `jobfeed/feed.py` without modifying the tests.
3. Added case-insensitive city matching and support for city aliases.
4. Updated experience parsing to identify the minimum accepted years of experience.
5. Removed duplicate jobs using company, job title, and normalized city.
6. Added a FastAPI `/jobs` endpoint with city, role, and fresher-only filters.
7. Built an additional frontend with search, filtering, and sorting functionality.
8. Skipped live deployment and real application integration because the supplied dataset and application URLs are fictional.