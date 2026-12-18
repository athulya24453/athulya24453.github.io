import type { ImageMetadata } from "astro";

export const outreachPath = "/ai-outreach-programs";
export const outreachHref = `${import.meta.env.BASE_URL.replace(/\/$/, "")}${outreachPath}/`;

const descriptions = import.meta.glob<string>("../content/outreach/*/description.txt", {
  eager: true,
  query: "?raw",
  import: "default",
});

const images = import.meta.glob<ImageMetadata>(
  "../content/outreach/*/*.{avif,gif,jpeg,jpg,png,webp,AVIF,GIF,JPEG,JPG,PNG,WEBP}",
  { eager: true, import: "default" },
);

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

type OutreachProgram = {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  cover: ImageMetadata;
  photos: ImageMetadata[];
};

function formatProgramDate(date: string) {
  if (date.length === 4) return date;

  const programDate = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(programDate.getTime()) || programDate.toISOString().slice(0, 10) !== date) {
    return undefined;
  }

  return dateFormatter.format(programDate);
}

function collectPrograms() {
  const imagePaths = Object.keys(images);
  const files = [...Object.keys(descriptions), ...imagePaths];
  const folders = new Set(files.map((file) => file.slice(0, file.lastIndexOf("/"))));
  const programs = new Map<string, OutreachProgram>();

  for (const folder of folders) {
    const folderName = folder.slice(folder.lastIndexOf("/") + 1);
    const match = /^(\d{4}(?:-\d{2}-\d{2})?) - (\S.*)$/.exec(folderName);
    if (!match) {
      console.warn(`[Outreach] Name "${folderName}" using YYYY-MM-DD - Program Location or YYYY - Program Location.`);
      continue;
    }

    const [, date, location] = match;
    const dateLabel = formatProgramDate(date);
    if (!dateLabel) {
      console.warn(`[Outreach] "${folderName}" needs a valid calendar date.`);
      continue;
    }

    const photoPaths = imagePaths
      .filter((path) => path.startsWith(`${folder}/`))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const coverPath = photoPaths.find((path) => path === `${folder}/cover.png`)
      ?? photoPaths.find((path) => /^cover\./i.test(path.slice(folder.length + 1)))
      ?? photoPaths[0];
    if (!coverPath) {
      console.warn(`[Outreach] "${folderName}" needs at least one supported image.`);
      continue;
    }

    const locationSlug = location
      .toLowerCase()
      .normalize("NFC")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "");
    const slug = [date, locationSlug].filter(Boolean).join("-");
    if (programs.has(slug)) {
      console.warn(`[Outreach] "${folderName}" needs a distinct location name for this date.`);
      continue;
    }

    programs.set(slug, {
      slug,
      title: `${location}: ${dateLabel}`,
      date,
      location,
      description: descriptions[`${folder}/description.txt`]?.trim() ?? "",
      cover: images[coverPath],
      photos: photoPaths.filter((path) => path !== coverPath).map((path) => images[path]),
    });
  }

  return [...programs.values()].sort(
    (a, b) => b.date.localeCompare(a.date) || a.location.localeCompare(b.location),
  );
}

export const outreachPrograms = collectPrograms();
