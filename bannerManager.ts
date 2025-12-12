import { App, MarkdownView, TFile } from 'obsidian';
import { HeroBannerSettings } from './settings';

const CSS_CLASSES = {
    WRAPPER: 'hero-banner-wrapper',
    IMG: 'hero-banner-img',
    HAS_BANNER: 'has-hero-banner',
    PREVIEW_VIEW: 'markdown-preview-view',
    SCROLLER: 'cm-scroller'
};

export class BannerManager {
    app: App;
    settings: HeroBannerSettings;

    constructor(app: App, settings: HeroBannerSettings) {
        this.app = app;
        this.settings = settings;
    }

    public updateBanner(view: MarkdownView) {
        if (!view) return;

        const file = view.file;
        if (!file) return;

        const contentEl = view.contentEl;
        const targets = this.getTargetElements(contentEl);
        const bannerValue = this.getBannerValue(file);

        if (!bannerValue) {
            this.removeBanners(targets);
            return;
        }

        const src = this.resolveImageSource(bannerValue, file);
        this.renderBanners(targets, src);
    }

    public removeBannerFromView(view: MarkdownView) {
        const contentEl = view.contentEl;
        contentEl.querySelectorAll(`.${CSS_CLASSES.WRAPPER}`).forEach(el => el.remove());
        contentEl.querySelectorAll(`.${CSS_CLASSES.HAS_BANNER}`).forEach(el => el.removeClass(CSS_CLASSES.HAS_BANNER));
    }

    // Method to clean up all views (useful for unload)
    public unload() {
         this.app.workspace.iterateAllLeaves((leaf) => {
            if (leaf.view instanceof MarkdownView) {
                this.removeBannerFromView(leaf.view);
            }
        });
    }

    private getTargetElements(contentEl: HTMLElement): HTMLElement[] {
        return [
            contentEl.querySelector(`.${CSS_CLASSES.PREVIEW_VIEW}`),
            contentEl.querySelector(`.${CSS_CLASSES.SCROLLER}`)
        ].filter(el => el !== null) as HTMLElement[];
    }

    private getBannerValue(file: TFile): string | null {
        const cache = this.app.metadataCache.getFileCache(file);
        return cache?.frontmatter?.[this.settings.bannerKey] ?? null;
    }

    private resolveImageSource(src: string, file: TFile): string {
        if (src.match(/^https?:\/\//)) {
            return src;
        }
        // Handle local files
        const localFile = this.app.metadataCache.getFirstLinkpathDest(src, file.path);
        if (localFile) {
            return this.app.vault.getResourcePath(localFile);
        }
        return src;
    }

    private removeBanners(targets: HTMLElement[]) {
        targets.forEach(target => {
            const banner = target.querySelector(`.${CSS_CLASSES.WRAPPER}`);
            if (banner) banner.remove();
            target.removeClass(CSS_CLASSES.HAS_BANNER);
        });
    }

    private renderBanners(targets: HTMLElement[], src: string) {
        targets.forEach(target => {
            let banner = target.querySelector(`.${CSS_CLASSES.WRAPPER}`) as HTMLElement;
            if (!banner) {
                banner = createDiv({ cls: CSS_CLASSES.WRAPPER });
                target.prepend(banner);
                target.addClass(CSS_CLASSES.HAS_BANNER);
            }

            let img = banner.querySelector(`.${CSS_CLASSES.IMG}`) as HTMLImageElement;
            if (!img) {
                img = banner.createEl('img', { cls: CSS_CLASSES.IMG });
                img.alt = 'Hero Banner';
            }

            // Only update if changed
            if (img.src !== src) {
                img.src = src;
            }
        });
    }
}
