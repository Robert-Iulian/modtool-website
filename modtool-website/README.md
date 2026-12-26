# Mod Tool website

Static presentation website for the Mod Tool modding toolkit. It is written in English and can be read in the 14 languages of the application.

## Preview

There is no build step or dependency installation. Use the local server below so browsers can load the external SVG icon sprite.

For a local preview server, run `npm start` from the project directory, then open `http://localhost:5500`. Keep that terminal open while viewing the site; use Ctrl+C to stop the server. Refresh the browser after editing files. The server uses Node.js built-ins and only serves the website's public files.

The home page presents the app, its five supported conversions, download availability, and the original Licenses panel beside Download. Its Credits row opens a separate page, using the original license-row appearance. It uses a simple grayscale layout without an application mockup. The site does not open, upload, or process files.

The header and footer use `assets/branding/modtool-symbol.svg` and `assets/branding/modtool-wordmark.svg`, rendered normally by the browser. They match the desktop application's folded-M symbol and original white-to-blue Mod Tool wordmark, including the 28 px symbol, 10 px gap and 126 × 34 px wordmark proportions at full size. The wordmark SVG is copied unchanged from the application. The images retain their proportions, and the header branding scales down on narrow screens. The favicon, `assets/branding/modtool-icon.svg`, is the application's original black rounded badge, copied unchanged. The footer includes the creator credit, copyright, and GitHub link. The tool table and Extract step use `assets/icons/app-icons.svg`, containing 12 original vector icons converted from WPF to an SVG sprite. No application code or project files are bundled.

The hero has a native canvas plasma-wave animation. It runs at up to 30 frames per second, pauses when offscreen or in a hidden tab, and displays a still wave when reduced motion is enabled. It requires no external assets or libraries.

The Christmas theme has a light snowfall drawn by `snow.js`; it is the only one with something falling, the others use their own shapes just for clicks. Flakes are pushed aside by the mouse or a finger. It never blocks clicks, pauses in a hidden tab, and is turned off when reduced motion is enabled. To remove it, delete the `snow.js` script tag from `home.html` and `credits.html`.

### Holidays

`assets/holidays/` decorates the site by itself, using the visitor's date. Outside these periods the site is plain, without snow:

| Name | When |
| --- | --- |
| `christmas` | 1–28 December |
| `newyear` | 29 December – 7 January |
| `valentine` | 7–15 February |
| `martisor` | 24 February – 9 March |
| `easter` | Two weeks before Orthodox Easter to two days after (calculated each year) |
| `halloween` | 17 October – 1 November |

The palette button in the navigation lets visitors choose a theme, or `Simple` for none. Their choice is kept in the browser (`localStorage`) and wins over the calendar until they pick `Automatic` again.

Each holiday has its own garland, click shapes, logo hat, car, mascot and an object in the Licenses panel. Christmas has three cars that take turns, and on New Year fireworks fill the page. The ornaments swing when the mouse passes, the mascot talks, the object in Licenses floats and the car does a wheelie. While the car drives, its rims show the pattern of the holiday and the rear wheel throws small shapes, most of all when it accelerates (`wheelArt` in `holidays.js`). Clicking has its own surprises: ornaments pop and send a wave along the wire, the car honks, the mascot does its own trick, the object bursts and, on New Year, a rocket flies to the mouse. Otherwise the mascots are calm: they only blink and breathe. With reduced motion everything stays still.

The panels are decorated too: frost, snow and icicles at Christmas, gold fans and glitter on New Year, a quilt with lace and a bow for Valentine's Day, cross-stitch and a twisted cord for Mărțișor, vines, grass and eggs at Easter, cobwebs and slime at Halloween. The mouse melts the frost, which then freezes again; in the other themes it lights up the texture. All of it is drawn in code (`panelArt` in `holidays.js`). A garland stays under the navigation bar while the page scrolls: lights at Christmas, tinsel on New Year, a satin ribbon for Valentine's Day, the red and white cord for Mărțișor, a spring vine at Easter, cobwebs at Halloween (`garlands` in `holidays.js`).

Preview one with `home.html?holiday=halloween`. In `config.js`, `holiday` sets the theme for visitors who have not chosen one: a name, `"none"` or `"auto"`. Dates and colors are at the top of `holidays.js`; pictures (AI-generated) are in a folder per holiday.

The separate `credits.html` page is a simple text list of the application's documented research and technologies: Technyx by PredatorCZ, Blender's navigation reference, Microsoft .NET / WPF and format documentation, NVorbis, OggVorbisEncoder, Khronos glTF, and Xiph.Org Ogg. It is linked from the Credits row in the Licenses panel, with a link back to the home page. These acknowledgments do not replace the application's third-party license notices. The website itself uses only native HTML, CSS and JavaScript.

## Languages

The flag button in the navigation lists the languages in the same order as the application. The site opens in English until a visitor picks another one; the choice is kept in the browser. Preview one with `home.html?lang=ro`.

The pages stay in English and `languages.js` holds the translations, with the English text as the key. After changing a text in the HTML, change its key too; a text without a translation stays in English. On phones the navigation links move into a menu.

## Public links

Add the public GitHub URLs to `window.MODTOOL_CONFIG` in `config.js` when ready:

- `repositoryUrl`: application repository.
- `releaseUrl`: release or download page. If empty, the repository's latest release page is used.
- `downloadsRepository`: `owner/name` of the repository whose release downloads are counted in the hero. The total covers all release files; the count stays hidden if GitHub is unavailable.

Controls without a real destination use `href="#"` placeholders until the relevant links are supplied. No software license is assumed or granted by this website. License notices must reflect the application's actual dependencies.

Mod Tool is available for Windows. The Windows download button uses `releaseUrl` when available and otherwise links to `#`.

## Home address

The main page is `home.html`. The default `index.html` opens it automatically, so the browser address ends in `/home.html`. The tab title remains Mod Tool. Credits navigation links directly to the named home page. Both files use relative paths and work in any hosting subdirectory.

## GitHub Pages

Upload these source files to the repository, preserving their structure. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the branch, and use the root directory. All asset paths are relative, so project subdirectories are supported.

## Files and privacy

The website has no backend, external libraries, external fonts, analytics, or cookies. The only things kept in the browser are the theme and the language a visitor picks (`modtool-theme` and `modtool-language` in `localStorage`); they are never sent anywhere. The home page makes one JavaScript request, to the public GitHub API, for the download count. The configuration contains only public links and the public repository name. No screenshot, local path, machine address, account details, or application files are included.

Publish only the website files in this folder. Preview screenshots, historical backups, application binaries, debug symbols, and temporary files have been removed. `.gitignore` excludes these files alongside common credentials, personal settings, editor files, and generated artifacts. Review any new files before publishing.

The preview server resolves the website folder relative to its own script and listens only on `localhost`. No particular user, drive, Desktop location, or machine address is required.
