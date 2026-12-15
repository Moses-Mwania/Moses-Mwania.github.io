# Moses Mwania · ePortfolio

Live site: **https://moses-mwania.github.io**

ePortfolio for the Erasmus Mundus Copernicus Master in Digital Earth (CDE): Earth observation, SAR and humanitarian GIS.

## How the site is organised
| Path | What it is |
|---|---|
| `index.html` | The whole page (sections: About, Semester 1, Live map, Projects, Experience, Footprint, Skills, Contact) |
| `assets/css/style.css` | Colours, fonts and layout (light theme) |
| `assets/js/projects.js` | **Project texts.** Edit this file to add or change projects |
| `assets/js/main.js` | Interactivity (filters, pop-ups, Syria explorer, maps) |
| `assets/data/syria.json` | Syria temperature data (ERA5-Land, 1981–2025) |
| `assets/img/` | All images |
| `files/` | Put `Moses_Mwania_CV.pdf` here. The "Download CV" button appears automatically |

## Add a new project
1. Upload the image(s) to `assets/img/`.
2. Open `assets/js/projects.js`, copy one `{ ... }` block, change the text and image names.
3. Commit. The site updates within a minute or two.

Built with plain HTML/CSS/JS, Leaflet and Chart.js. Hosted free on GitHub Pages.
