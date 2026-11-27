CYPHERICO / HOJICHA44 — scroll showcase

Extract all files into a directory and open index.html in a modern browser.
No server, installation, external dependencies or network connection required
(except for the GitHub link). Scroll down to move through the 12 scenes.
WebGL2 is preferred; a software CAD renderer is included as a fallback.

Source: the supplied Hojicha44 project archive, v0.5.4 engineering sample.
Gasket pad geometry is generated from the actual plate-tab land coordinates;
compressed thicknesses follow the case interface specification. Acoustic
benefits are design objectives, not measured comparative results. Colourways
are concepts. The default mac_left keymap is shown (firmware layers 0–3).

The source layout, plate, case and keymap are generator-driven; the routed PCB
is an engineering implementation, not asserted to be fully auto-generated.

Project: https://github.com/cypherico/hojicha44

POLISHED REVISION
Sharp CAD edges and planar faces now have separate, angle-weighted normals.
Full controller mesh is used in both rendering paths, with narrowed auxiliary
ENIG rings on the visual proxy to prevent overlap. The MCU position follows
the actual socket grid and USB channel (Left 118.0,31.5; Right 173.5,31.5 mm),
not the midpoint of the wider shared opening. The switch and actuator follow
the original project render envelope; the nice!nano and switch are visual
proxies, not certified manufacturer models.

COMMUNITY
The branch diagram is illustrative, not a fabricated commit history. On an
HTTP(S) host, the browser requests recent public commits directly from GitHub.
If GitHub is unreachable, rate-limited or offline, the history link remains.

EMAIL SIGNUP (Netlify Forms)
1. Deploy this folder to Netlify, with index.html at the site root.
2. Enable form detection in the site's Forms settings and redeploy.
3. Check that the development-updates form appears under Forms.
4. In index.html set window.CYPHERICO_FORMS_ENABLED = true and redeploy.
5. Submit a test address and confirm the submission appears in Netlify Forms.
   Configure notifications/export or connect your email marketing service.
   Sending campaigns, unsubscribe handling and privacy disclosures require
   your own mailing-list service/process. This package collects submissions
   once configured; it does not send marketing mail or create a provider account.
   Preview mode does not store or transmit an email or claim signup success.
   For GitHub Pages or other static hosting, connect an external form endpoint
   and adapt community.js rather than enabling the Netlify integration.

ATTRIBUTION
KLP Lamé keycap geometry by braindefender, CC BY-SA 4.0.
https://github.com/braindefender/KLP-Lame-Keycaps
https://creativecommons.org/licenses/by-sa/4.0/
Converted to quantized web meshes and reduced-detail software meshes.

Studio revision: WebGL2 real-time depth-map shadows, refined studio shader and higher sampling; CPU fallback uses supersampling and screen-space contact occlusion. The cutaway ghosts the actual enclosure and crops around a PORON tab. The optional 1 mm foam insert follows an inset PCB outline and is a design concept, not a released CAD component or a validated fit. The signup still needs Netlify Forms activation.
