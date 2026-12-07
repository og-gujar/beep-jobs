const API_BASE = "http://127.0.0.1:8000";

const roleInput = document.getElementById("role-search");
const citySelect = document.getElementById("city-filter");
const sortSelect = document.getElementById("sort-filter");
const fresherCheckbox = document.getElementById("fresher-only");
const searchButton = document.getElementById("search-button");
const clearButton = document.getElementById("clear-button");
const jobList = document.getElementById("job-list");
const jobCount = document.getElementById("job-count");
const resultsLabel = document.getElementById("results-label");
const errorMessage = document.getElementById("error-message");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function formatDate(value) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? escapeHTML(value)
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
let currentJobs = [];
function getMinExperience(experience = "") {
  const match = String(experience).match(/\d+/);
  return match ? Number(match[0]) : Infinity;
}


function renderJobs(jobs) {
  currentJobs = jobs;

  const sortedJobs = [...jobs];
  const sortValue = sortSelect.value;

  switch (sortValue) {
    case "latest":
      sortedJobs.sort((a, b) =>
        new Date(b.posted_on) - new Date(a.posted_on)
      );
      break;

    case "oldest":
      sortedJobs.sort((a, b) =>
        new Date(a.posted_on) - new Date(b.posted_on)
      );
      break;

    case "experience-low":
      sortedJobs.sort((a, b) =>
        getMinExperience(a.experience) -
        getMinExperience(b.experience)
      );
      break;

    case "experience-high":
      sortedJobs.sort((a, b) =>
        getMinExperience(b.experience) -
        getMinExperience(a.experience)
      );
      break;
  }

  jobCount.textContent = sortedJobs.length;

  resultsLabel.textContent =
    sortedJobs.length === 1
      ? "1 opportunity found"
      : `${sortedJobs.length} opportunities found`;

  if (!sortedJobs.length) {
    jobList.innerHTML = `
      <div class="state-card">
        No matches this time. Try another role or city.
      </div>`;
    return;
  }

  jobList.innerHTML = sortedJobs.map((job) => {
    const rawUrl = job.url || "";
    let parsedUrl = null;

    try {
      parsedUrl = new URL(rawUrl);
    } catch {
      parsedUrl = null;
    }

    const isValidUrl = parsedUrl &&
      ["http:", "https:"].includes(parsedUrl.protocol);

    const isDemoUrl = isValidUrl &&
      (parsedUrl.hostname === "example.com" ||
       parsedUrl.hostname.endsWith(".example.com"));

    const safeUrl = isValidUrl && !isDemoUrl
      ? escapeHTML(parsedUrl.href)
      : "#";

    return `
      <article class="job-card">
        <div class="job-topline">
          <span class="job-tag">
            ${escapeHTML(job.city || "Location not listed")}
          </span>
          <span class="job-id">${escapeHTML(job.id || "JOB")}</span>
        </div>

        <h3>${escapeHTML(job.title || "Untitled role")}</h3>

        <div class="company">
          ${escapeHTML(job.company || "Company not listed")}
        </div>

        <div class="job-details">
          <span>⌁ ${escapeHTML(job.experience || "Experience not listed")}</span>
          <span>📍 ${escapeHTML(job.city || "Location not listed")}</span>
        </div>

        <div class="job-actions">
          <span class="posted">
            Posted ${formatDate(job.posted_on)}
          </span>

          <a
            class="apply-link"
            href="${safeUrl}"
            target="_blank"
            rel="noopener noreferrer"
            data-demo="${!isValidUrl || isDemoUrl}"
          >
            Apply now ↗
          </a>
        </div>
      </article>`;
  }).join("");
}


async function fetchJobs() {
  const params = new URLSearchParams();
  const role = roleInput.value.trim();
  const city = citySelect.value;

  if (role) params.set("q", role);
  if (city) params.set("city", city);
  params.set("fresher_only", String(fresherCheckbox.checked));

  jobList.innerHTML = `<div class="state-card">Finding opportunities for you<span class="loader"></span></div>`;
  errorMessage.hidden = true;

  try {
    const response = await fetch(`${API_BASE}/jobs?${params.toString()}`);
    if (!response.ok) throw new Error(`API returned HTTP ${response.status}`);
    const data = await response.json();
    renderJobs(data.jobs || []);
  } catch (error) {
    jobCount.textContent = "—";
    resultsLabel.textContent = "Could not load opportunities";
    jobList.innerHTML = "";
    errorMessage.hidden = false;
    errorMessage.textContent = `Unable to connect to the job API. Make sure the FastAPI server is running at ${API_BASE}. Details: ${error.message}`;
  }
}

sortSelect.addEventListener("change", () => {
  renderJobs(currentJobs);
});

jobList.addEventListener("click", (event) => {
  const applyButton = event.target.closest(".apply-link");

  if (!applyButton) return;

  if (applyButton.dataset.demo === "true") {
    event.preventDefault();

    alert(
      "This is a demo job listing. The application link is currently unavailable."
    );
  }
});

searchButton.addEventListener("click", fetchJobs);
clearButton.addEventListener("click", () => {
  roleInput.value = "";
  citySelect.value = "";
  fresherCheckbox.checked = true;
  fetchJobs();
});
roleInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") fetchJobs();
});
citySelect.addEventListener("change", fetchJobs);
fresherCheckbox.addEventListener("change", fetchJobs);

fetchJobs();