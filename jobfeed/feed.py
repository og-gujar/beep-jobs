
"""Tiny job feed for freshers. Read data/jobs.json, clean it, and filter it."""

import json
import re

CITY_ALIASES = {
    "bangalore": "Bengaluru",
    "gurgaon": "Gurugram",
    "delhi": "New Delhi",
    "navi mumbai": "Mumbai"
}


def load(path="data/jobs.json"):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def normalize_city(city):
    c = city.strip().lower()
    return CITY_ALIASES.get(c, c.title())


def min_years(experience):
    """Smallest number of years a post accepts."""
    e = experience.lower()

    if "fresher" in e or "intern" in e:
        return 0

    nums = re.findall(r"\d+", e)

    return int(nums[0]) if nums else None


def is_fresher(job):
    """A post is for freshers if it accepts 0 or 1 years."""
    y = min_years(job["experience"])
    return y is not None and y <= 1


def dedupe(jobs):
    """Remove duplicate posts using company, title and city."""
    seen = set()
    out = []

    for j in jobs:
        k = (
            j["company"].strip().casefold(),
            j["title"].strip().casefold(),
            normalize_city(j["city"]).casefold()
        )

        if k not in seen:
            seen.add(k)
            out.append(j)

    return out


def fresher_feed(jobs):
    return [
        dict(j, city=normalize_city(j["city"]))
        for j in dedupe(jobs)
        if is_fresher(j)
    ]


def search(jobs, city=None, role_contains=None, fresher_only=True):
    """Search jobs by city, role and fresher eligibility."""

    results = fresher_feed(jobs) if fresher_only else [
        dict(j, city=normalize_city(j["city"]))
        for j in dedupe(jobs)
    ]

    if city:
        target_city = normalize_city(city).casefold()
        results = [
            j for j in results
            if j["city"].casefold() == target_city
        ]

    if role_contains:
        query = role_contains.strip().casefold()
        results = [
            j for j in results
            if query in j["title"].casefold()
        ]

    return sorted(
        results,
        key=lambda j: j.get("posted_on") or "",
        reverse=True
    )
