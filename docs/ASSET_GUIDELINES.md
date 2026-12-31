# Provider-independent artwork pipeline

Every game must be visually usable without generated art. Render functional board geometry, cells, pieces, colors, labels and hit targets directly using CSS/DOM/SVG/Canvas as appropriate. Separate game logic from decorative assets. Optional artwork uses local relative paths and cannot change game rules or control positions. Use accessible labels independent of imagery. Implement graceful fallback on absence, load error or invalid content, no broken-image icon or retry loop. Test the artwork-free version and offline operation after static serving. No external image API is called automatically.

## Prompt files
Create `assets/prompts/NNN-slug.md` whether using Copilot, Antigravity or another agent. If enhanced art would add no value, write a short N/A rationale instead. The owner may paste each standalone English prompt into a tool of choice. Do not assume any specific model or tool can generate images. Keep provided optional asset filenames stable; never reference an uncreated file as required.

For each image define:
- Asset ID, target filename and folder, function, priority, target width/height and aspect ratio, transparency, preferred output format and size budget.
- Composition, subject count/pose, viewpoint, palette, art style, lighting, scale consistency, safe margins, contrast, cropping and sprite cell layout if used.
- Exact standalone English prompt (repeat necessary style details so no previous conversation is required).
- Negative constraints: no copied commercial art, logos, watermark, lettering, ambiguous objects or inappropriate details.
- Fallback rendering and acceptance: expected appearance, transparent edge check, alignment, compression, contrast, original content and usage permission.
- Status: pending/generated/reviewed/accepted/rejected; provenance, source/tool/date and license/usage rights only when known. Unknown rights mean do not publish.
- Use PNG for transparent assets when WebP transparency not guaranteed; WebP for compact decorative photographs/illustrations, SVG for original simple geometry. Match exact filename/format on delivery; convert or change references explicitly, not by guessing.

## Example standalone prompts (game 004)
Shared art direction: friendly original illustrated wooden river scene, flat hand-painted shapes, warm greens and muted blues, soft daylight, clean silhouettes. All objects designed for touch-scale legibility, not based on commercial game art.

### wolf.png
512x512 RGBA transparent, centered with 12% margin, side view facing right. Prompt: "Create an original single friendly gray wolf, full body, side view facing right, warm muted gray with forest-green accent, clean flat hand-painted shapes, soft daylight, centered with 12 percent empty padding, crisp chunky silhouette readable at 64 pixels, transparent background, no text, no scenery, no additional animals, no border, no logo or watermark." Fallback: labeled original SVG/CSS piece.
### sheep.png
512x512 RGBA transparent, same proportions and side view. Prompt: "Create an original single friendly cream-colored sheep, full body, side view facing right, clean flat hand-painted shapes, soft daylight, muted cream and warm gray, centered with 12 percent empty padding, crisp chunky silhouette readable at 64 pixels, transparent background, no text, no scenery, no additional animals, no border, no logo or watermark." Fallback: labeled original piece.
### carrot.png
512x512 RGBA transparent. Prompt: "Create an original single orange carrot with a short green leafy top, simple diagonal side view, clean flat hand-painted shapes, soft daylight, muted orange and forest green, centered with 12 percent empty padding, crisp silhouette readable at 64 pixels, transparent background, no text, no scenery, no other objects, no border, no logo or watermark." Fallback: labeled original piece.
### boat.png
768x384 RGBA transparent. Prompt: "Create an original small empty wooden rowboat, side view with room for a farmer plus one item, warm brown clean flat hand-painted shapes, soft daylight, centered with 12 percent empty padding, crisp silhouette readable at small scale, transparent background, no people, no animals, no cargo, no text, no logo or watermark." Fallback: CSS/SVG boat outline with two labeled slots.
### river.webp
1280x720 opaque. Prompt: "Create an original calm river landscape for a wide horizontal thinking puzzle background, bird's-eye slightly angled view, distinct grassy left and right banks with open unobstructed spaces for pieces, broad muted blue river in the center, soft daylight, warm forest-green flat hand-painted shapes, low visual clutter, no boat, no characters, no text, no game interface, no logo or watermark." Fallback: CSS river and bank colors.

These are examples, not generated/accepted assets. The game-specific prompt file specifies actual relative paths and validation. Farmer can be original SVG or receive another standalone prompt.
