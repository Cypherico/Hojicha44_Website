CYPHERICO / HOJICHA44 — FINAL QA EDITION

Extract all files together and open index.html in a modern browser. No build or CDN is required for the animation.

RENDERING
- Actual CAD-derived indexed geometry (approximately 276,000 triangles). Normal product scenes use a single opaque depth-tested render, with no dynamic shadow pass, motion blur, precomputed frames or transparency stencil tricks.
- Acoustic transition: two live opaque views, rendered independently with the same moving camera, then composited in premultiplied alpha (WebGL) or weighted straight alpha (CPU). Broad continuous elliptical falloff on the cutaway, not a hard rectangular opacity mask. The lower assembly cannot be overwritten by partially transparent exterior triangles. The physical sectional cuts on the case are illustrative: the front wall is removed above the floor to expose the suspended plate and pads.
- WebGL2 uses native antialiasing. The WebAssembly fallback rasterizes geometry directly; it is slower and its silhouette smoothing is approximate. During the acoustic transition there are two geometry passes; elsewhere only one. Browser/device FPS may vary.
- Debug: window.cyphericoRenderStats reports active renderer, triangle/group count, pass count, completed render count and latest CPU-side frame duration. It does not report GPU completion time.
- Key legends are projected onto the measured keycap crown. Encoder and switch details include visual proxies, and foam is an optional concept, not a finalized CAD insert.

WIRED / WIRELESS
- Independent USB-C cable from off-screen host to the left half; separate 3.5 mm TRRS lead joining the inner ports at the actual case/params.py mouth positions. No USB splitter. The cable and integrated boots are low-poly live 3D geometry, depth-tested with the keyboard. The jack bodies use the supplied CAD, aligned to the original mouth datums. The interconnect uses short straight plug axes and a shallow curve. The cable shape is illustrative, not a validated commercial cable fit. All cable visibility is a function of the current scroll position. The encoder knob-to-cover clearance is 0.90 mm as specified in case/params.py, including push travel.
- The supplied electronics.yaml calls TRRS an optional bring-up/debug link, with BLE primary. The animation contrasts configurations, not a hot-plug procedure. The project specifies disconnecting USB and switching both halves off before connecting or removing TRRS. Do not assume the service link is validated for everyday use.

SCROLL
Native scrolling, weighted scene pacing, nearby magnetic settling after user momentum subsides. Reduced-motion setting respected. The logo, text and first live frame appear together. No placeholder in the normal startup.

MAILING LIST
Deploy the extracted directory to Netlify, enable Forms detection, set window.CYPHERICO_FORMS_ENABLED = true in index.html, and redeploy. The form is declared in signup-form.html. Local preview does not collect email addresses. Configure privacy disclosure and subscriber handling before public launch. Live submissions require hosting.

BUILD
WebAssembly source: render-source/raster.c. Rebuild with clang --target=wasm32 -O3 -fno-builtin -nostdlib -Wl,--no-entry -Wl,--export-memory -Wl,--export=__heap_base -Wl,--initial-memory=16777216 -Wl,--max-memory=268435456 raster.c -o raster.wasm. Base64 encode binary into raster.js as RASTER_WASM.
