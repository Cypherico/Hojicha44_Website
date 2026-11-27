CYPHERICO / HOJICHA44 — REAL-TIME RENDERER

Extract all files into one directory, then open index.html in a modern browser.
No install, build, server or CDN is required for the 3D animation. GitHub commit fetching and the email form need a network connection / configured hosting.

Rendering
- Actual CAD-derived indexed geometry; 274,534 triangles maximum, 52 material/assembly batches maximum. No runtime shadow-map pass, image sequences, frame blending, motion blur or sprite sheets.
- WebGL2 uses native antialiasing (where supported) and up to 2x device pixel resolution. The geometry is uploaded once. No re-render if only the keymap legend changes.
- WebAssembly CPU fallback runs a compiled scanline rasterizer with backface rejection and silhouette edge smoothing. It is not expected to match hardware WebGL speed or antialiasing.
- Gasket view uses gradual opacity, spatial taper and proportional camera zoom. The case foam is a concept insert, not finalized CAD.
- For debugging: in browser developer tools, enter cyphericoRenderStats to see backend, draw groups and the latest frame's CPU-side duration. GPU timing is not measured by that field.

Testing: headless Chromium, WebGL explicitly disabled, 1440x900 viewport, four-second scripted page scroll, measured requestAnimationFrame callback cadence (not unique rendered model frames): original scroll 18.25/s, Studio 2.75/s, this version 35.5/s. These are single local measurements; not a real-device 60 FPS guarantee. WebGL2 context creation is blocked in the test environment, so the hardware path has not been visually or performance verified. Mobile layout was also checked in the CPU fallback.

Signup: deploy the extracted directory to Netlify, enable Forms detection and redeploy. The static form is declared in signup-form.html. Local preview does not collect email addresses. Configure subscriber handling and privacy disclosure before public launch.

The WebAssembly C source is in render-source/raster.c. Rebuild using clang --target=wasm32 -O3 -fno-builtin -nostdlib -Wl,--no-entry -Wl,--export-memory -Wl,--export=__heap_base -Wl,--initial-memory=16777216 -Wl,--max-memory=268435456 raster.c -o raster.wasm, then base64-encode into raster.js as RASTER_WASM.
