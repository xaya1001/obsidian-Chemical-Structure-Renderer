# Chemical Structure Renderer Plugin for Obsidian

This plugin, empowered by [Ketcher](https://github.com/epam/ketcher), [Indigo](https://github.com/epam/Indigo), and inspired by [Obsidian-Chem](https://github.com/Acylation/obsidian-chem), enable visualization of chemical structures right in your Obsidian notes. Also, a special thank you to OpenAI's GPT-4 for contributing to this project.

## Functionality
This plugin allows you to represent chemical compounds in your notes using the SMILES notation. By simply writing the SMILES string inside a code block tagged with 'smiles', the plugin will render a visual representation of the chemical structure in the live preview mode.

## Usage
Install the plugin and write one structure or reaction per line in a `smiles` code block. Switch to Live Preview or Reading view to see the images. Click an image or focus it and press Enter or Space to copy its SMILES, including any CXSMILES extension, without the caption.

### Journal-style grids and captions

In 1.3.1, multiple structures in one block form a grid with extra space between rows and columns. Each row centers the structures vertically and aligns the first lines of their captions on a common baseline.

Indigo draws bonds at 37 px to keep bond lengths and atom labels consistent. Small images stay at their original size. Wider images shrink proportionally to fit the maximum image width (300 px by default) or the note, whichever is narrower.

Use `::` to add a centered caption. Only the first `::` separates the caption from the SMILES. You can mix labeled and unlabeled structures.

    ```smiles
    CC#N :: 1
    CCO :: 1a
    CC(=O)Oc1ccccc1C(=O)O :: 92: Aspirin
    CC(=O)O
    ```

Standalone labels such as **1** and **1a** appear in bold. In **92**: Aspirin, the colon and name use regular weight. When the first `:` or `：` has text on both sides, only the text before it is bold.

### Structures and reactions

    ```smiles
    OC1=CC=C(CC2N(CCC3=CC(OC)=C(C(OC4=CC5=C(C=C4OC)CCN(C)C5C6)=C23)OC)C)C=C1OC7=CC=C6C=C7
    ```

    ```smiles
    COC1=CC=CC(C(SC)=O)=C1>>COC2=CC=CC(C([H])=O)=C2
    COC1=CC=CC(C(O)=O)=C1.OC>>COC2=CC=CC(C(OC)=O)=C2
    ```

### CXSMILES

Keep the extension on the same line, with a space before the opening `|`. Preserve the semicolons inside `|$…$|` even when a label is empty. Add any caption after the closing `|`.

    ```smiles
    *C(*)CC(*)CC(*)* |$;;Pol_p;;;Q_e;;;star_e;M_p$| :: Polymer
    ```

Support for individual CXSMILES extensions depends on the configured Indigo service.

### Rendered examples

![Journal-style grid and dark mode](img/journal-grid.png)

---

![structure](img/Berbamine.png)

---

![twoReaction](img/twoReaction.png)

---

![cxsmiles](img/cxsmiles.png)

## Compatibility Note
Due to overlapping functionalities, please be aware that this plugin may conflict with the [Obsidian-Chem](https://github.com/Acylation/obsidian-chem) plugin, as both plugins transform 'smiles' code blocks. Therefore, we recommend not enabling both plugins simultaneously to avoid any potential issues.

## Settings
Choose SVG or PNG, the rendering server, and a maximum image width in pixels. This sets the grid column width. Enter a positive whole number. An empty or invalid width resets to 300.

**Dark mode** controls how images appear on dark screens.

- **Auto** (default) inverts the lines and blends the background into your theme.
- **Light card** places the original image on a rounded, light background.
- **Off** displays the original image unchanged.

Light themes, printing, and PDF exports use the original image colors.

## Render service
In the settings, the 'server' field is set to a ketcher + indigo service hosted by epam.

The plugin sends each structure without its caption to the server. It requests multiple lines in parallel and displays them in note order. It keeps up to 200 images in memory per plugin session, reusing them for the same server, format, and SMILES.

server: `https://lifescience.opensource.epam.com`

ketcher demo page: [https://lifescience.opensource.epam.com/KetcherDemoSA/index.html](https://lifescience.opensource.epam.com/KetcherDemoSA/index.html)

If you have privacy concerns and wish to switch to your own service, you can set up a service following the tutorial in the link below. Once you have set up your service, you can change the 'server' field to your own domain URL.

**tutorial link: in progress**

official documentation is available at: [https://lifescience.opensource.epam.com/indigo/service/index.html](https://lifescience.opensource.epam.com/indigo/service/index.html) and [https://github.com/epam/ketcher/blob/master/DEVNOTES.md#simple-server](https://github.com/epam/ketcher/blob/master/DEVNOTES.md#simple-server)


## License
This plugin is licensed under the [MIT License](https://choosealicense.com/licenses/mit/).

## Acknowledgements
[Ketcher](https://github.com/epam/ketcher) and [Indigo](https://github.com/epam/Indigo) were developed by EPAM.

Thanks to EPAM for their open-source contributions to the field of chemical informatics, which made this plugin possible.

EPAM's HOME page: [https://lifescience.opensource.epam.com/index.html](https://lifescience.opensource.epam.com/index.html)

Many thanks to [Obsidian-Chem](https://github.com/Acylation/obsidian-chem).

## Support
For any issues or suggestions related to this plugin, please open an issue in the GitHub repository.
