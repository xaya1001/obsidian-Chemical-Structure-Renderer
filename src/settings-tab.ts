import { App, PluginSettingTab, Setting } from 'obsidian';
import ChemicalStructureRendererPlugin from './main';
import { DarkMode, DEFAULT_WIDTH, ImageFormat, normalizeWidth } from './utils';

export default class ChemicalStructureRendererSettingsTab extends PluginSettingTab {
  plugin: ChemicalStructureRendererPlugin;

  constructor(app: App, plugin: ChemicalStructureRendererPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl('h2', { text: 'Chemical Structure Renderer Plugin Settings' });

    new Setting(containerEl)
      .setName('Maximum image width')
      .setDesc(`Enter a positive whole number in pixels. Empty or invalid values reset to ${DEFAULT_WIDTH}.`)
      .addText(text => {
        text.setPlaceholder(DEFAULT_WIDTH)
          .setValue(this.plugin.settings.width)
          .onChange(async value => {
            this.plugin.settings.width = normalizeWidth(value);
            await this.plugin.saveSettings();
          });
        text.inputEl.addEventListener('blur', () => text.setValue(this.plugin.settings.width));
      });

    new Setting(containerEl)
      .setName('Server')
      .setDesc('Set the server to use for rendering')
      .addText(text => text
        .setPlaceholder('Enter server URL')
        .setValue(this.plugin.settings.server)
        .onChange(async value => {
          this.plugin.settings.server = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('Image format')
      .setDesc('Choose the format of the rendered image')
      .addDropdown(dropdown => dropdown
        .addOption('image/svg;base64', 'SVG')
        .addOption('image/png;base64', 'PNG')
        .setValue(this.plugin.settings.format)
        .onChange(async (value: ImageFormat) => {
          this.plugin.settings.format = value;
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('Dark mode')
      .setDesc('Choose how structures appear in dark themes. Printing and PDF exports keep the original colors.')
      .addDropdown(dropdown => dropdown
        .addOption('auto', 'Auto (blend with theme)')
        .addOption('light-card', 'Light card')
        .addOption('off', 'Off (original colors)')
        .setValue(this.plugin.settings.darkMode)
        .onChange(async (value: DarkMode) => {
          this.plugin.settings.darkMode = value;
          await this.plugin.saveSettings();
        }));
  }
}
