import { fetchFeaturedRepos, type GithubRepo } from "./projectGithub";
import { getProjectGallery, type GalleryImage } from "./projectGallery";

const GITHUB_USERNAME = "uimp3";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const FEATURED_REPOS = [
  // "portfolio",
  "ecomindala-coffee-traceability-case-study",
  "la_cosecha",
  "Retro-Car-Racing",
  // "TaskManagerIA",
  // "CanchasSinteticas",
  // "reto_unidad1_edwin_munoz",
];

/**
 * Local metadata for every featured repo. Used when the GitHub API is
 * unavailable or rate-limited during a build, so the page never loses cards.
 */
const FALLBACK_REPOS: Record<string, GithubRepo> = {
  "ecomindala-coffee-traceability-case-study": {
    name: "ecomindala-coffee-traceability-case-study",
    description: "Inventory and coffee traceability system built with Django.",
    html_url: `https://github.com/${GITHUB_USERNAME}/ecomindala-coffee-traceability-case-study`,
    language: "Python",
    topics: ["django", "python", "postgresql", "inventory", "traceability"],
    stargazers_count: 0,
    fork: false,
    archived: false,
  },
  "la_cosecha": {
    name: "la_cosecha",
    description: "Inventory and sales API with a web store",
    html_url: `https://github.com/${GITHUB_USERNAME}/la_cosecha`,
    language: "Python",
    topics: ["fastapi", "python", "postgresql", "inventory", "sales"],
    stargazers_count: 0,
    fork: false,
    archived: false,
  },
  "Retro-Car-Racing": {
    name: "Retro-Car-Racing",
    description: "2D car racing game built with Python and PyGame.",
    html_url: `https://github.com/${GITHUB_USERNAME}/Retro-Car-Racing`,
    language: "Python",
    topics: ["python", "pygame", "game"],
    stargazers_count: 0,
    fork: false,
    archived: false,
  },
};

export interface ProjectCardData {
  name: string;
  title: string;
  description: string;
  tags: string[];
  htmlUrl: string;
  gallery: GalleryImage[];
}

interface ProjectsLocale {
  titles: Record<string, string>;
  cardTags: Record<string, string[]>;
  descriptions: Record<string, string>;
  screenshotAlt: string;
}

/**
 * Single entry point for the Projects section's data: fetches the featured repos
 * and enriches each one with its description and screenshot gallery, ready to render.
 */
export const getProjectCards = async (locale: ProjectsLocale): Promise<ProjectCardData[]> => {
  const repos = await fetchFeaturedRepos(GITHUB_USERNAME, FEATURED_REPOS);

  // Guarantee every featured repo renders, even if the GitHub call failed.
  for (const name of FEATURED_REPOS) {
    const alreadyIncluded = repos.some(
      (repo) => repo.name.toLowerCase() === name.toLowerCase(),
    );
    const fallback = FALLBACK_REPOS[name];

    if (!alreadyIncluded && fallback) {
      repos.push(fallback);
    }
  }

  repos.sort(
    (a, b) =>
      FEATURED_REPOS.findIndex((name) => name.toLowerCase() === a.name.toLowerCase()) -
      FEATURED_REPOS.findIndex((name) => name.toLowerCase() === b.name.toLowerCase()),
  );

  return repos
    .map((repo) => {
      const fallbackTags = repo.topics.length ? repo.topics : repo.language ? [repo.language] : [];
      const tags = locale.cardTags?.[repo.name] ?? fallbackTags.slice(0, 3);
      const description = locale.descriptions?.[repo.name] || repo.description || "";
      const title = locale.titles?.[repo.name] || repo.name;
      const gallery = getProjectGallery(repo.name, repo.name, locale.screenshotAlt);

      return {
        name: repo.name,
        title,
        description,
        tags,
        htmlUrl: repo.html_url,
        gallery,
      };
    })
    // A repo without screenshots would render a broken card: skip it rather than crash.
    .filter((project) => project.gallery.length > 0);
};
