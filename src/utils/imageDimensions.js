const dimensions = {
  'headshot': [1000, 1500],
  'projects/temu-cover': [763, 605],

  // Final screenshots
  'projects/temu/final/back-to-top': [2880, 2000],
  'projects/temu/final/checkout': [2850, 3416],
  'projects/temu/final/dark-mode': [2880, 2000],
  'projects/temu/final/homepage': [2880, 2000],
  'projects/temu/final/product-cards': [2880, 2000],
  'projects/temu/final/product-details': [2850, 3484],
  'projects/temu/final/size-validation': [2880, 2000],

  // Original website
  'projects/temu/original/deal-categories': [1405, 368],
  'projects/temu/original/discount-timer': [1405, 242],
  'projects/temu/original/homepage-clutter': [1504, 725],
  'projects/temu/original/minimum-order': [1405, 1288],
  'projects/temu/original/product-navigation': [1405, 2037],
  'projects/temu/original/product-titles': [1405, 145],
  'projects/temu/original/promotional-popup': [638, 1380],
  'projects/temu/original/search-results': [1405, 759],

  // Prototypes
  'projects/temu/prototype/homepage': [3840, 2160],
  'projects/temu/prototype/product-details': [3840, 2160],
  'projects/temu/prototype/quick-checkout': [3840, 2160],

  // Sketches
  'projects/temu/sketches/category': [1536, 2048],
  'projects/temu/sketches/checkout': [1536, 2048],
  'projects/temu/sketches/homepage': [1536, 2048],
  'projects/temu/sketches/mobile': [1536, 2048],
  'projects/temu/sketches/search': [1536, 2048],

  // Wireframes
  'projects/temu/wireframes/desktop': [1129, 353],
  'projects/temu/wireframes/mobile': [944, 717],
}

const assets = import.meta.glob(
  [
    '../assets/**/*.{png,webp,jpg,jpeg}',
    '!../assets/headshot.png',
    '!../assets/projects/temu/sketches/*.png',
    '!../assets/projects/temu/final/*.png',
    '!../assets/projects/temu/original/deal-categories.png',
    '!../assets/projects/temu/original/homepage-clutter.png',
    '!../assets/projects/temu/original/minimum-order.png',
    '!../assets/projects/temu/original/product-navigation.png',
    '!../assets/projects/temu/original/promotional-popup.png',
    '!../assets/projects/temu/original/search-results.png',
  ],
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const dimensionsByUrl = new Map()

for (const [filePath, imageUrl] of Object.entries(assets)) {
  const key = filePath
    .replace('../assets/', '')
    .replace(/\.(png|webp|jpg|jpeg)$/i, '')

  const size = filePath.endsWith('/headshot.png')
    ? [1024, 1536]
    : dimensions[key]

  if (size) {
    dimensionsByUrl.set(imageUrl, {
      width: size[0],
      height: size[1],
    })
  }
}

export function getImageDimensions(imageUrl) {
  return dimensionsByUrl.get(imageUrl) || {}
}

export default dimensions