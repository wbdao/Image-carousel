# JavaScript Image Carousel

A lightweight, responsive, and accessible **image carousel** built with vanilla JavaScript. It includes:

- Left/right arrow controls
- Auto-advance with configurable interval
- Clickable navigation dots
- Pause on hover/focus, resume on leave
- Keyboard navigation (← / →)
- No external dependencies

## Features

- **Configurable auto-advance interval** via HTML `data-auto-interval` or runtime API.
- **Autoplay toggle** via `data-autoplay` or API.
- Fully responsive and accessible (ARIA roles, keyboard support).
- Works in all modern browsers.

## Installation

1. Download the HTML, CSS, and JS code from this repository.
2. Include the code in your project.

```html
<link rel="stylesheet" href="carousel.css">
<script src="carousel.js" defer></script>
```

## Usage

Add the carousel markup to your HTML:

```html
<div class="carousel" data-auto-interval="5000" data-autoplay="true">
  <div class="carousel-viewport">
    <div class="carousel-track">
      <div class="slide"><img src="image1.jpg" alt="Description 1"></div>
      <div class="slide"><img src="image2.jpg" alt="Description 2"></div>
    </div>
  </div>
  <button class="carousel-btn prev">Prev</button>
  <button class="carousel-btn next">Next</button>
  <div class="carousel-dots"></div>
</div>
```

### Configurable Attributes

- `data-auto-interval`: Interval in milliseconds for auto-advance (default: 5000). Set to `0` to disable.
- `data-autoplay`: `true` or `false` to enable/disable autoplay.

## Runtime API

Access the carousel instance via `element._carousel`:

```js
const api = document.querySelector('.carousel')._carousel;

// Methods
api.next();              // Go to next slide
api.prev();              // Go to previous slide
api.goTo(index);         // Go to specific slide
api.setAutoInterval(ms); // Change auto-advance interval
api.setAutoplay(true);   // Enable autoplay
api.setAutoplay(false);  // Disable autoplay
```

## Customization

- Replace image URLs and `alt` text in `.slide` elements.
- Adjust CSS variables for colors, sizes, and transitions.

## License

MIT License
