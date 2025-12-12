# Obsidian Hero Banner

A plugin for [Obsidian](https://obsidian.md) that displays a hero image at the top of your notes based on a frontmatter property. This brings a Notion-like aesthetic to your Obsidian vault.

## Features

- **Dynamic Hero Images**: Automatically renders an image specified in your note's frontmatter.
- **Configurable Key**: Choose which frontmatter key to use (default: `banner`).
- **Support for Multiple Sources**: Works with both remote URLs (http/https) and local images within your vault.
- **Live Updates**: The banner updates instantly as you edit the frontmatter or switch files.
- **Responsive Design**: Adjusts gracefully to different view modes (Editing & Reading).

## Usage

1. Add a `banner` property to your note's frontmatter (YAML).
2. Set the value to an image URL or an internal link.

### Example

```yaml
---
banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
---
```

Or using a local image:

```yaml
---
banner: "Assets/my-hero-image.jpg"
---
```

## Settings

You can customize the plugin via **Settings > Hero Banner**.

- **Banner Frontmatter Key**: Change the key used to look up the image. For example, you can set this to `cover` or `hero` if you prefer those property names.

## Development

If you want to contribute or modify the plugin:

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the watcher for development.
4. Run `npm run build` to build the production version.

## License

MIT
