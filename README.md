# WEDOO front-end Boilerplate
Automated webpack tool to build HTML site prototypes.
© WEDOO 2022.

## Requirements
Use Node 18.x.x.

Execute `npm i` to install dependencies.

## Running the boilerplate

Commands:
-  `npm run live` to compile the project and run int live on a local webserver (port 3001)
-  `npm run build` to build the project in the local `dist` folder
	1. Builds the HTML pages from PUG files, processes the SCSS files into a single CSS file, bundles all JS into a single JS file.
	2. Compiles an SVG file from the SVGs contained in the `/svg`n folder.
	3. Copies all assets from `src` to `dist` folder
	4. Copies all fonts from `src` to `dist` folder
	5. Validates HTML files
	6. Checks accessibility
	7. Purges unneccessary CSS

## Folder structure
**/src**
- **/components** Contains single components with PUG, SCSS and JS files
- **/fonts** Contains local fonts (not required for Google fonts)
- **/pug** Contains website pages in PUG format
-- **/global** Contains PUG code used in all templates/pages
-- **/templates** Contains PUG pages templates
- **/SCSS** Contains general CSS code (BS5 imports, mixins, etc.)
- **/svg** Contains SVG files that will be compiled in a single sprite
- **app.js** Entry point