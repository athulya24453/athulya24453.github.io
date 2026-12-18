# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Add an AI Outreach Program

Create one folder per program directly inside `src/content/outreach`. Use a
space on each side of the hyphen before the location. Use `YYYY-MM-DD - Program
Location` for a full date or `YYYY - Program Location` when only the year is known.

```text
src/content/outreach/
  2025-08-23 - Kandy/
    cover.png
    description.txt
    photo-01.jpg
    photo-02.jpg
```

This example creates the tile **Kandy: 23 August 2025**. A folder named
`2025 - Kandy` creates **Kandy: 2025**.

- Include at least one AVIF, GIF, JPEG, PNG, or WebP image. Name the intended
  tile image `cover.png` or use the matching extension, such as `cover.jpeg`.
  The build also recognizes `cover.png.jpeg`. If there's no named cover, it
  uses the first image by filename.
- Add `description.txt` for the description on the program page. Save it as
  UTF-8 plain text with a blank line between paragraphs. The program can appear
  while its description is pending.
- Use filenames such as `photo-01.jpg` and `photo-02.jpg` to order the additional
  photos in the gallery.

Astro discovers the program folders during the build and lists the latest events
first. To publish a new program, commit and push its folder to `main` so the
GitHub Pages workflow rebuilds the site.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
