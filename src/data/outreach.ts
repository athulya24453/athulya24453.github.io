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

function collectPrograms() {
  const files = [...Object.keys(descriptions), ...Object.keys(images)];
  const folders = new Set(files.map((file) => file.slice(0, file.lastIndexOf("/"))));
  const programs = new Map<string, OutreachProgram>();

  for (const folder of folders) {
    const folderName = folder.slice(folder.lastIndexOf("/") + 1);
    const match = /^(\d{4}-\d{2}-\d{2}) - (\S.*)$/.exec(folderName);
    if (!match) {
      console.warn(`[Outreach] Name "${folderName}" using YYYY-MM-DD - Program Location.`);
      continue;
    }

    const [, date, location] = match;
    const programDate = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(programDate.getTime()) || programDate.toISOString().slice(0, 10) !== date) {
      console.warn(`[Outreach] "${folderName}" needs a valid calendar date.`);
      continue;
    }

    const coverPath = `${folder}/cover.png`;
    const cover = images[coverPath];
    const description = descriptions[`${folder}/description.txt`]?.trim();
    if (!cover || !description) {
      console.warn(`[Outreach] "${folderName}" needs cover.png and a nonempty description.txt.`);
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

    const photos = Object.keys(images)
      .filter((path) => path.startsWith(`${folder}/`) && path !== coverPath)
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((path) => images[path]);

    programs.set(slug, {
      slug,
      title: `${location}: ${dateFormatter.format(programDate)}`,
      date,
      location,
      description,
      cover,
      photos,
    });
  }

  return [...programs.values()].sort(
    (a, b) => b.date.localeCompare(a.date) || a.location.localeCompare(b.location),
  );
}

export const outreachPrograms = collectPrograms();
