import { fetchFeaturedRepos } from "./projectGithub";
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
  descriptions: Record<string, string>;
  screenshotAlt: string;
}

/**
 * Single entry point for the Projects section's data: fetches the featured repos
 * and enriches each one with its description and screenshot gallery, ready to render.
 */
export const getProjectCards = async (locale: ProjectsLocale): Promise<ProjectCardData[]> => {
  const repos = await fetchFeaturedRepos(GITHUB_USERNAME, FEATURED_REPOS);
  const hasLaCosecha = repos.some((repo) => repo.name.toLowerCase() === "la_cosecha");

  if (!hasLaCosecha) {
    repos.push({
      name: "la_cosecha",
      description: "Inventory and sales API with a web store",
      html_url: "https://github.com/uimp3/la_cosecha",
      language: "Python",
      topics: ["fastapi", "postgresql", "inventory", "sales"],
      stargazers_count: 0,
      fork: false,
      archived: false,
    });
  }

  return repos
    .map((repo) => {
      const tags = repo.topics.length ? repo.topics : repo.language ? [repo.language] : [];
      const description = locale.descriptions[repo.name] || repo.description || "";
      const title = locale.titles[repo.name] || repo.name;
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
