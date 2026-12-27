# Changelog

## 1.3.1 - 2026-12-27

### Changed

- Multiple structures now appear in a journal-style grid with more space between rows and columns. Each row centers the structures vertically and aligns compound numbers on a common baseline.
- Indigo now renders structures with `render-bond-length: 37` so bonds and atom labels share a consistent scale. Small images stay at their original size. Only images wider than the configured limit or the available space shrink proportionally.
- Standalone numbers and labels are bold. In captions such as **92**: Aspirin, only the number is bold. The colon and name use regular weight. Both `:` and `：` work as separators.

## 1.3.0 - 2026-12-27

### Added

- Give a structure a name or number by appending a caption, as in `CCO :: Ethanol`. Only the first `::` separates the caption. You can mix labeled and unlabeled structures in one block. ([#2](https://github.com/xaya1001/obsidian-Chemical-Structure-Renderer/issues/2))
- Click an image or focus it and press **Enter** or **Space** to copy the SMILES. The clipboard and the rendering service both receive the full structure, including any CXSMILES extension, without the caption.
- Choose how structures appear in dark themes. **Auto** (the default) inverts the lines and blends the background into the theme. **Light card** places the image on a light background. **Off** keeps the original image. Light themes, printouts and PDF exports retain the original colors. ([#4](https://github.com/xaya1001/obsidian-Chemical-Structure-Renderer/issues/4))
- The README now shows how to preserve empty labels in a CXSMILES extension and add a caption after it.

### Changed

- Structures in a block render in parallel and appear in the order you wrote them.
- Identical requests share one render. A per-session cache holds up to 200 images by server, format and SMILES, evicting the least recently used entry first. Failed requests can be retried.
- Error cards follow the active theme and wrap long SMILES strings and error details.

### Fixed

- PNG data URLs now use the correct `image/png` media type.
- Trailing slashes in the server URL no longer produce duplicate slashes in the render path.
- Image width must be a positive whole number of pixels. Empty or invalid values reset to 300 px.

## 1.2.0 - 2025-02-04

### Added

- Rendering errors now show the affected SMILES and expandable error details.

## 1.1.0 - 2023-06-15

### Changed

- Switched rendering requests to Obsidian’s `requestUrl` API and moved static styles into `styles.css`.

## 1.0.0 - 2023-06-04

### Added

- Render structures and reactions from multi-line `smiles` blocks as SVG or PNG. Choose the image width and rendering server in settings.
