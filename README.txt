CYPHERICO / HOJICHA44 — ORGANIC DESK EDITION

Extract all files into one directory, then open index.html in a modern browser.
No install, build, server or CDN is required for the 3D animation. GitHub commit fetching and the email form need a network connection / configured hosting.

Rendering
- Actual CAD-derived indexed geometry; 274,534 triangles maximum, 52 material/assembly batches maximum. No runtime shadow-map pass, image sequences, frame blending, motion blur or sprite sheets.
- WebGL2 uses native antialiasing (where supported) and up to 2x device pixel resolution. The geometry is uploaded once. No re-render if only the keymap legend changes.
- WebAssembly CPU fallback runs a compiled scanline rasterizer with backface rejection and silhouette edge smoothing. It is not expected to match hardware WebGL speed or antialiasing.
- Gasket view uses gradual opacity, spatial taper and proportional camera zoom. The case foam is a concept insert, not finalized CAD.
- For debugging: in browser developer tools, enter cyphericoRenderStats to see backend, draw groups and the latest frame's CPU-side duration. GPU timing is not measured by that field.

Scroll pacing: weighted native-scroll timeline with longer holds on the hero, acoustic cutaway, each keymap, assembly, finishes and open source. C2-continuous easing between holds; no scroll interception, momentum simulation, motion blur or image blending.
Key legends: cached ink glyphs projected in strips over the measured concave/tilted keycap crown, with a multiply blend. They are a surface-projected overlay, not baked 3D textures. Original firmware data retained. Gasket pad contact surfaces have a 0.05 mm visual clearance per face; source CAD is unchanged. The normal loading sequence shows no static image; an emergency fallback is shown only if both renderer paths fail.
Lighting: directional contrast and a broad studio intensity gradient, without adding a live shadow pass. CPU renderer performs an extra higher-resolution still redraw after scrolling stops (230 ms), not while moving.

Testing: headless Chromium with WebGL disabled, 1440x900 and 390x844 viewports. Four-second scripted continuous scroll measured 35.25 and 51.75 animation callbacks/s respectively (55 and 91 actual rendering calls across the four seconds, including intentionally stationary holds). Desktop and mobile scene screenshots visually checked. These local results are not actual-device frame-rate guarantees; hardware WebGL remains unverified.

Signup: deploy the extracted directory to Netlify, enable Forms detection and redeploy. The static form is declared in signup-form.html. Local preview does not collect email addresses. Configure subscriber handling and privacy disclosure before public launch.

The WebAssembly C source is in render-source/raster.c. Rebuild using clang --target=wasm32 -O3 -fno-builtin -nostdlib -Wl,--no-entry -Wl,--export-memory -Wl,--export=__heap_base -Wl,--initial-memory=16777216 -Wl,--max-memory=268435456 raster.c -o raster.wasm, then base64-encode into raster.js as RASTER_WASM.

Magnetic edition: the first actual model frame gates a joint 480 ms entrance. Native wheel/touch/keyboard gestures are followed by optional nearby scene settling; reverse pulls after a deliberate gesture are suppressed, reduced-motion disables this behavior. The acoustic cutaway uses exaggerated visual-only spacing (labelled on-screen). The encoder is a simplified dimension-matched proxy derived from the original GLB body, bushing and pin envelope, rather than a modified production part.

Desk edition: adds two connectivity chapters. The single USB cable is drawn from the left controller; both halves retain their BLE split connection. Environment and retracting cable are projected lightweight SVG props, not physical CAD assets. The gasket view is a wider cutaway of the original enclosure, without exaggerated separation. The acoustic foam is conceptual. Magnetic settling waits for 220 ms of quiet input and uses a quintic easing curve.

Mat edition: removes laptop and mouse. Environment references supplied env/mat.png palette and pencil composition; projected props are lightweight approximations. Inner assembly, foam and bottom shell are present from the beginning. Focus crop is continuous and bottom-case opacity is independent.

Organic desk revision: opaque geometry and nearest translucent surfaces are independently depth-tested. CPU composites once after all geometry, GPU uses an opaque pass plus a nearest transparent depth/color pass only during acoustic transitions. A gradually moving soft section boundary avoids fading every internal surface at once; the near case wall has its own continuous opacity. This is an illustrative single-layer cutaway, not full physically accurate multilayer transparency. The desk mat extends beyond the model viewport. Keyboard halves have independent rotations and staggered positions; wire endpoints, shadows and overlays follow those transforms. The second cable is an illustrative branched cable-routing concept, NOT a supported USB inter-half data connection. Current project README specifies BLE between halves and USB host on left. Tested with Chromium WebAssembly fallback at 1440×900 and 390×844; GPU path implemented but not verified because WebGL unavailable in test environment. No geometry-count increase.
