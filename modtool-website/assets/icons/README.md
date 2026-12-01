# Application icons

`app-icons.svg` preserves the vector geometry from the desktop application's `Resources/Icons.xaml`, using a 24 × 24 view box and `currentColor` strokes.

Symbols: `archive`, `cube`, `animation`, `audio`, `text`, `search`, `folder`, `file`, `reset`, `play`, `pause`, `cancel`.

Usage:

```html
<svg class="icon" aria-hidden="true"><use href="assets/icons/app-icons.svg#archive"/></svg>
```

Branding images are kept separately in `../branding/`. Source assets remain in the desktop application.
