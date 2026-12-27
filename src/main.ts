import { Notice, Plugin, requestUrl } from 'obsidian';

import ChemicalStructureRendererSettingsTab from './settings-tab';
import {
  DarkMode, DEFAULT_WIDTH, ImageCache, ImageFormat, imageDataUrl,
  normalizeWidth, parseStructureLine, renderUrl,
} from './utils';

interface ChemicalStructureRendererSettings {
  width: string;
  server: string;
  format: ImageFormat;
  darkMode: DarkMode;
}

const DEFAULT_SETTINGS: ChemicalStructureRendererSettings = {
  width: DEFAULT_WIDTH,
  server: 'https://lifescience.opensource.epam.com',
  format: 'image/svg;base64',
  darkMode: 'auto',
};

async function copySmiles(smiles: string) {
  try {
    await navigator.clipboard.writeText(smiles);
    new Notice('Copied SMILES');
  } catch {
    new Notice('Could not copy SMILES');
  }
}

export default class ChemicalStructureRendererPlugin extends Plugin {
  settings: ChemicalStructureRendererSettings;
  private readonly cache = new ImageCache();

  getImage(smiles: string): Promise<string> {
    const { server, format } = this.settings;
    const url = renderUrl(server);
    return this.cache.getOrLoad(url, format, smiles, async () => {
      const response = await requestUrl({
        url,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': format,
        },
        body: JSON.stringify({
          struct: smiles,
          query: '',
          output_format: format,
          options: {},
        }),
        throw: false,
      });

      if (response.status >= 400) {
        let message = `Server error: ${response.status}`;
        try {
          const data = JSON.parse(response.text);
          const detail = data.message || data.error;
          if (detail) message += ` - ${detail}`;
        } catch {
          // Non-JSON error responses still have an HTTP status.
        }
        throw new Error(message);
      }

      return imageDataUrl(format, response.text);
    });
  }

  async renderImage({ smiles, caption }: ReturnType<typeof parseStructureLine>): Promise<HTMLElement> {
    try {
      const image = document.createElement('img');
      image.src = await this.getImage(smiles);
      image.className = 'chemical-structure-image';
      image.alt = smiles;
      image.title = 'Click to copy SMILES';
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Copy SMILES: ${smiles}`);
      image.tabIndex = 0;
      image.addEventListener('click', () => copySmiles(smiles));
      image.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          image.click();
        }
      });

      const width = this.settings.width + 'px';
      if (!caption) {
        image.style.width = width;
        return image;
      }

      const figure = document.createElement('figure');
      figure.className = 'chemical-structure-figure';
      figure.style.width = width;
      const label = document.createElement('figcaption');
      label.className = 'chemical-structure-caption';
      label.textContent = caption;
      figure.append(image, label);
      return figure;
    } catch (error) {
      console.error(`Rendering Error: ${error}`);
      const errorContainer = document.createElement('div');
      errorContainer.className = 'chemical-structure-error';

      const title = document.createElement('strong');
      title.textContent = 'Chemical structure rendering failed';

      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Show error details';
      const pre = document.createElement('pre');
      pre.textContent = error.message;

      const code = document.createElement('code');
      code.textContent = `Problematic SMILES: ${smiles}`;

      details.append(summary, pre);
      errorContainer.append(title, details, code);
      return errorContainer;
    }
  }

  async renderImagesFromCodeBlock(text: string, el: HTMLElement) {
    const structures = text.split('\n').map(parseStructureLine).filter(line => line.smiles);
    const container = document.createElement('div');
    container.className = 'chemical-structure-container';
    container.dataset.darkMode = this.settings.darkMode;
    const images = await Promise.all(structures.map(line => this.renderImage(line)));
    container.append(...images);
    el.appendChild(container);
  }

  async onload() {
    await this.loadSettings();
    this.addSettingTab(new ChemicalStructureRendererSettingsTab(this.app, this));
    this.registerMarkdownCodeBlockProcessor('smiles', (source, el) =>
      this.renderImagesFromCodeBlock(source, el)
    );
  }

  async loadSettings(): Promise<void> {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.settings.width = normalizeWidth(this.settings.width);
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
  }
}
