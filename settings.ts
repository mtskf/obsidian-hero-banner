import { App, PluginSettingTab, Setting, Plugin } from 'obsidian';

export interface HeroBannerSettings {
	bannerKey: string;
}

export const DEFAULT_SETTINGS: HeroBannerSettings = {
	bannerKey: 'banner',
}

export class HeroBannerSettingTab extends PluginSettingTab {
	plugin: Plugin & { settings: HeroBannerSettings; saveSettings: () => Promise<void> };

	constructor(app: App, plugin: Plugin & { settings: HeroBannerSettings; saveSettings: () => Promise<void> }) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Banner Frontmatter Key')
			.setDesc('The key in the frontmatter to use for the image URL.')
			.addText(text => text
				.setPlaceholder('banner')
				.setValue(this.plugin.settings.bannerKey)
				.onChange(async (value) => {
					this.plugin.settings.bannerKey = value;
					await this.plugin.saveSettings();
				}));
	}
}
