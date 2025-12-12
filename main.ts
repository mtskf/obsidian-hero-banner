import { Plugin, MarkdownView, debounce } from 'obsidian';
import { BannerManager } from './bannerManager';
import { HeroBannerSettings, DEFAULT_SETTINGS, HeroBannerSettingTab } from './settings';

export default class HeroBannerPlugin extends Plugin {
	settings: HeroBannerSettings;
	private bannerManager: BannerManager;

	async onload() {
		await this.loadSettings();

		this.bannerManager = new BannerManager(this.app, this.settings);

		// Add settings tab
		this.addSettingTab(new HeroBannerSettingTab(this.app, this));

		const debouncedUpdate = debounce(this.updateCurrentViewBanner.bind(this), 100, true);

		// Listen for file changes (opening a new file)
		this.registerEvent(
			this.app.workspace.on('active-leaf-change', () => {
				this.updateCurrentViewBanner();
			})
		);

		// Listen for layout changes (e.g. switching between Editing and Reading mode)
		this.registerEvent(
			this.app.workspace.on('layout-change', () => {
				this.updateCurrentViewBanner();
			})
		);

		// Listen for metadata changes (editing frontmatter)
		this.registerEvent(
			this.app.metadataCache.on('changed', (file) => {
				const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
				if (activeView && activeView.file && activeView.file.path === file.path) {
					debouncedUpdate();
				}
			})
		);

		// Initialize on plugin load if a file is already open
		this.app.workspace.onLayoutReady(() => {
			this.updateCurrentViewBanner();
		});
	}

	onunload() {
		this.bannerManager.unload();
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
		this.updateCurrentViewBanner();
	}

	private updateCurrentViewBanner() {
		const view = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (view) {
			this.bannerManager.updateBanner(view);
		}
	}
}
