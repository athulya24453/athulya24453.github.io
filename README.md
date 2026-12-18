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

Create one folder per program directly inside `src/content/outreach`. Name each
folder `YYYY-MM-DD - Program Location`, with a space on each side of the second
separator. For example:

```text
src/content/outreach/
  2025-08-23 - Kandy/
    cover.png
    description.txt
    photo-01.jpg
    photo-02.jpg
```

This example creates the tile **Kandy: 23 August 2025**. Use the exact filenames
`cover.png` and `description.txt`. Save the description as UTF-8 plain text, with
a blank line between paragraphs. Any additional AVIF, GIF, JPEG, PNG, or WebP
images in the folder appear in the program's photo gallery. Use filenames such
as `photo-01.jpg` and `photo-02.jpg` to control their order.

Astro discovers completed program folders automatically and lists the latest
events first. To publish a new program, commit and push its folder to `main` so
the GitHub Pages workflow rebuilds the site.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
