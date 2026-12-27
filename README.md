# Chemical Structure Renderer Plugin for Obsidian

This plugin, empowered by [Ketcher](https://github.com/epam/ketcher), [Indigo](https://github.com/epam/Indigo), and inspired by [Obsidian-Chem](https://github.com/Acylation/obsidian-chem), enable visualization of chemical structures right in your Obsidian notes. Also, a special thank you to OpenAI's GPT-4 for contributing to this project.

## Functionality
This plugin allows you to represent chemical compounds in your notes using the SMILES notation. By simply writing the SMILES string inside a code block tagged with 'smiles', the plugin will render a visual representation of the chemical structure in the live preview mode.

## Usage
Install the plugin and write one structure or reaction per line in a `smiles` code block. Switch to Live Preview or Reading view to see the images. Click an image or focus it and press Enter or Space to copy its SMILES, including any CXSMILES extension, without the caption.

Add `::` followed by a compound number or name to show a centered, bold caption below the image. Only the first `::` separates the caption. For labels like **92**: Aspirin, use `:` or `：` between the number and name. When both sides of the first colon contain text, only the part before it is bold.

You can mix labeled and unlabeled structures in one block. Each row centers the structures vertically and aligns the first lines of their captions.

    ```smiles
    CC#N :: 1
    CCO :: 1a
    CC(=O)Oc1ccccc1C(=O)O :: 92: Aspirin
    CC(=O)O
    ```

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

![structure](https://github.com/xaya1001/obsidian-ketcher-smiles/blob/master/img/Berbamine.png)

---

![twoReaction](https://github.com/xaya1001/obsidian-ketcher-smiles/blob/master/img/twoReaction.png)

---

![cxsmiles](https://github.com/xaya1001/obsidian-ketcher-smiles/blob/master/img/cxsmiles.png)

## Compatibility Note
Due to overlapping functionalities, please be aware that this plugin may conflict with the [Obsidian-Chem](https://github.com/Acylation/obsidian-chem) plugin, as both plugins transform 'smiles' code blocks. Therefore, we recommend not enabling both plugins simultaneously to avoid any potential issues.

## Settings
Choose SVG or PNG, the rendering server, and a maximum image width in pixels. This sets the grid column width. Images keep their original size unless they need to shrink to fit the column or the note. Enter a positive whole number. An empty or invalid width resets to 300.

**Dark mode** controls how images appear on dark screens.

- **Auto** (default) inverts the lines and blends the background into your theme.
- **Light card** places the original image on a rounded, light background.
- **Off** displays the original image unchanged.

Light themes, printing, and PDF exports use the original image colors.

## Render service
In the settings, the 'server' field is set to a ketcher + indigo service hosted by epam.

The plugin sends each structure without its caption to the server. It requests a 37 px bond length so structures that fit the column share the same scale. Wider images shrink proportionally, including their bonds and atom labels.

The plugin requests multiple lines in parallel and displays them in note order. It keeps up to 200 images in memory per plugin session, reusing them for the same server, format, and SMILES.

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
