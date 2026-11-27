CYPHERICO / HOJICHA44 — PERFORMANCE EDITION

Open index.html from the extracted folder in a modern browser. No server, package installation, WebGL or GPU is required. Keep the assets folder next to index.html. Do not open index.html from inside the ZIP.

The model is a CAD-derived, pre-rendered scroll animation, not a real-time 3D renderer. Desktop has 32 intervals per moving transition; mobile has 24. The frames use native multisample antialiasing and are stored in compact WebP sprite sheets. Static views are supplied at higher resolution. Only the nearby sheets are decoded and retained. The keymaps, text, and annotation layers are HTML/SVG, not baked into the images. For users with reduced-motion enabled, the scenes switch without animated camera travel.

The acoustic cutaway fades the left half, case and other components while moving into the gasket close-up. The optional foam is a conceptual insert and is not a finalized CAD part.

DEPLOYMENT
Upload this folder to a static host. The GitHub section requests recent public repository commits where network access allows; the local branch diagram works without them. The mailing-list form is prepared for Netlify Forms. Enable Netlify form detection, deploy and verify a test submission, then set CYPHERICO_FORMS_ENABLED=true in index.html. Email collection is not active in the local preview. Keep signup-form.html in the published directory for detection. The render-source folder is optional for deployment.

EDITING
index.html contains styling and markup; story.js defines scenes, camera projection and overlays; layers.js contains firmware keymaps; player.js loads and composites the animation; frames.js maps sprite coordinates. community.js handles the GitHub and signup behavior.

To re-render after modifying geometry or camera scenes, use Python with vtk, numpy and pillow. Update render-source/scenes.json and the matching scenes in story.js together (and the model data if changing the geometry). From render-source run:
  python render_frames.py desktop 32
  python render_frames.py mobile 24
  python build_atlases.py
Remove existing assets/atlas/*.webp before rebuilding the atlas so changes are reflected. Render scripts use the included optimized CAD-derived mesh data; the original project archive remains the authoritative design source. Intermediate full-resolution frames may be removed after rebuilding if they are not referenced as first/last scene frames. The antialiased frame assets are included in this package; there is no need to re-render to open the site.
