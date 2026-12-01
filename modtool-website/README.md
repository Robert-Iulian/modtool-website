# Mod Tool website

Static presentation website for the Mod Tool modding toolkit. All content is in English to match the application's interface.

## Preview

There is no build step or dependency installation. Use the local server below so browsers can load the external SVG icon sprite.

For a local preview server, run `npm start` from the project directory, then open `http://localhost:5500`. Keep that terminal open while viewing the site; use Ctrl+C to stop the server. Refresh the browser after editing files. The server uses Node.js built-ins and only serves the website's public files.

The home page presents the app, its five supported conversions, download availability, and the original Licenses panel beside Download. Its Credits row opens a separate page, using the original license-row appearance. It uses a simple grayscale layout without an application mockup. The site does not open, upload, or process files.

The header and footer use `assets/branding/modtool-symbol.svg` and `assets/branding/modtool-wordmark.svg`, rendered normally by the browser. They match the desktop application's folded-M symbol and original white-to-blue Mod Tool wordmark, including the 28 px symbol, 10 px gap and 126 × 34 px wordmark proportions at full size. The wordmark SVG is copied unchanged from the application. The images retain their proportions, and the header branding scales down on narrow screens. The favicon, `assets/branding/modtool-icon.svg`, is the application's original black rounded badge, copied unchanged. The footer includes the creator credit, copyright, and GitHub link. The tool table and Extract step use `assets/icons/app-icons.svg`, containing 12 original vector icons converted from WPF to an SVG sprite. No application code or project files are bundled.

The hero has a native canvas plasma-wave animation. It runs at up to 30 frames per second, pauses when offscreen or in a hidden tab, and displays a still wave when reduced motion is enabled. It requires no external assets or libraries.

The separate `credits.html` page is a simple text list of the application's documented research and technologies: Technyx by PredatorCZ, Blender's navigation reference, Microsoft .NET / WPF and format documentation, NVorbis, OggVorbisEncoder, Khronos glTF, and Xiph.Org Ogg. It is linked from the Credits row in the Licenses panel, with a link back to the home page. These acknowledgments do not replace the application's third-party license notices. The website itself uses only native HTML, CSS and JavaScript.

## Public links

Add the public GitHub URLs to `window.MODTOOL_CONFIG` in `config.js` when ready:

- `repositoryUrl`: application repository.
- `releaseUrl`: release or download page. If empty, the repository's latest release page is used.

Controls without a real destination use `href="#"` placeholders until the relevant links are supplied. No software license is assumed or granted by this website. License notices must reflect the application's actual dependencies.

Mod Tool is available for Windows. The Windows download button uses `releaseUrl` when available and otherwise links to `#`.

## Home address

The main page is `home.html`. The default `index.html` opens it automatically, so the browser address ends in `/home.html`. The tab title remains Mod Tool. Credits navigation links directly to the named home page. Both files use relative paths and work in any hosting subdirectory.

## GitHub Pages

Upload these source files to the repository, preserving their structure. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the branch, and use the root directory. All asset paths are relative, so project subdirectories are supported.

## Files and privacy

The website has no backend, external libraries, external fonts, analytics, cookies, browser storage, or network requests initiated by JavaScript. The configuration contains only empty public-link fields. No screenshot, local path, machine address, account details, or application files are included.

Publish only the website files in this folder. Preview screenshots, historical backups, application binaries, debug symbols, and temporary files have been removed. `.gitignore` excludes these files alongside common credentials, personal settings, editor files, and generated artifacts. Review any new files before publishing.

The preview server resolves the website folder relative to its own script and listens only on `localhost`. No particular user, drive, Desktop location, or machine address is required.
