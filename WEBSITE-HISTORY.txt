CYPHERICO / HOJICHA44 — V2 / STUDIO MATERIAL EXPERIMENT

Extract all files together and open index.html in a modern browser. No build or CDN is required for the animation.

V2 MATERIAL AND LIGHTING UPGRADE
This is a separate experimental edition; the final revised V1 ZIP remains unchanged.
- All animation still uses the original V1 CAD-derived indexed geometry. No pre-rendered motion sequence, motion blur or interpolated screenshots.
- Offline ray/triangle intersection bake: 20 cosine-weighted hemisphere visibility rays and up to 8 soft-key visibility rays per vertex, per assembled half. Baked visibility is relaxed continuously in the acoustic cutaway and exploded view.
- Separate cover visibility maps from 24 projected key-light directions, derived from the cap and dial geometry. These are approximate soft shadows, not full global illumination.
- WebGL2: linear-light material shading, microfacet highlight, broad studio reflection lobes, Fresnel response, triplanar mip-filtered procedural height/roughness textures and antialiasing. The PBT, sintered case and anodized metal material descriptions follow the supplied project render scripts. These are real-time approximations, not a Cycles path-traced render.
- CPU fallback: baked lighting, cover shadows, material colors, and simplified per-vertex shading. It does not implement the same per-pixel reflection/micro-normal shader as WebGL.
- Projected case-silhouette ground shadows, textured desk surface and woven mat. The shadow silhouettes and texture assets are generated offline, but the product, cables and camera still move in real time.
- Fourteen scroll chapters, original GitHub links, contact form and revised final copy are retained. Bright material palette and hero camera elevation have been refined.

RENDERING
- Actual CAD-derived indexed geometry (approximately 276,000 triangles). Normal product scenes use a single opaque depth-tested render, with no dynamic shadow-map pass, motion blur, precomputed frames or transparency stencil tricks.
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

V2 ASSET REBUILD (optional)
From the site root, node render-source/export-geometry.js; then run render-source/bake.py, case-light.py, surfaces.py and material-map.py with Python (NumPy, SciPy, Numba, Pillow). The generated JS and image assets are already included; no build is needed to browse. The bake scripts use temporary files under /tmp.

V2.1 refinement: complete translucent shell X-ray, routed KiCad copper segment artwork (pcb-traces.js), softer studio shading and more defined cap shoulders. Camera framing is virtual rather than resizing the drawing surface throughout the sound/desk transition. The new X-ray is intentionally composited from independent opaque depth-resolved renders to avoid z-fighting. See QA.txt for verification and limitations.

V2.4 adds a 15th scene, the design statement, and refines legend rendering without changing firmware mappings or the 3D mesh.

V2.5: The opening hero and design statement translate with scroll distance, followed by the keyboard rising in front of the statement. The statement then fades and the acoustic title and labels appear. No mesh, copy or legend changes.

V2.8: Narrow silhouette-based optical rim and downward-facing thumb cluster during introductory rise. No global text distortion.

V2.9 entrance: right-facing single-half pose with thumb cluster down. Localized glass-inspired optical band follows the projected convex silhouette of the CAD-derived mesh (328 hull vertices); a masked, smoothly displaced copy of the introductory statement produces local refraction. The keyboard stays sharp; the remainder of the statement is unaffected. No new 3D rendering passes. This is an optical approximation rather than ray-traced refraction.

V2.10: Entrance now follows a monotonic projected-centre trajectory to the acoustic composition, with a stronger, localized diffused glass silhouette. No geometry, lighting or later scene changes.

V2.11 motion refinement: native scroll feeds a time-based damped scene position; nearby scene attraction remains direction-aware. The optical entrance has two separate, silhouette-localized refraction/diffusion bands. No animated geometry or subsequent chapter changes.

V2.12: Native scroll travel is 24% longer than V2.11. A critically damped presentation spring (omega 6.4/s, previously 10.8/s) carries velocity smoothly through input reversals; large navigation jumps remain immediate. Direction-aware magnetic settling is slower and has a slightly larger capture range. Identical chapter states are skipped; half transforms and desk projection are cached within each projection; the WASM output is copied directly to the display canvas without an intermediate canvas. Original models, materials, aura, annotations, text and chapter compositions are preserved. Reduced-motion mode bypasses the spring and attraction.

V2.13: Entrance-specific optimization. The right half holds its angled pose while initially rising on the composited model layer, then smoothly rotates into the acoustic composition. The glass band retains its CAD-projected silhouette, inner magnification, localized shear and outer diffusion; the animated SVG noise filter has been removed and shadow filtering simplified. Mask dimensions and text layout offsets are cached. The V2.12 spring, scroll travel, geometry, materials and remaining chapters are unchanged.

V2.14: Entrance polish. Fixed-pose compositing and cached silhouette; local optical masks, no mid-glide software refinement, earlier GPU target allocation, and unchanged-pixel shortcuts in the fallback rasterizer. No change to scene sequence or scroll physics. See QA.txt for measured limitations.

V2.15: Entrance-only compositing optimization. The glass effect now uses a cached headline and localized optical textures instead of moving live SVG filters. Keyboard geometry and global scroll motion are unchanged. See QA.txt for benchmark limitations.

V2.23: scroll distance is 3.5x V2.22. The full-width beige wash anticipates the keyboard with independent easing and resolves into the original solid gasket background. To adjust scroll travel, edit travelScale in story.js.

V2.24: Contribution flow now has its own one-way fade, with a stable local ink palette. Opening hold and acceleration ramp halved; the extended scroll travel and remaining motion curves are unchanged. See QA.txt for audit details.

V2.25: statement recession now begins at 8% and ends at 76% of entrance travel, with the keyboard reaching its final vertical placement at 81%. Optical lettering tracks the live text position and opacity. Aspect-aware moving pixel budgets and a limited sustained-slow-frame resolution downshift are used in both rendering backends; full-quality stationary views remain unchanged. See QA.txt for measured results.
