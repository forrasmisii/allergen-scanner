# Allergen Scanner

A mobile-friendly web app that scans product barcodes and checks ingredients for allergens — going beyond label claims to catch hidden dairy, gluten, and other allergens in the actual ingredient list.

## Motivation

"Lactose-free" labels can still contain dairy-derived ingredients like tejsav (lactic acid), casein, or whey. This app reads the real ingredient list so you can trust what you're eating.

## Features

- Barcode scanning via camera
- Ingredient lookup using the [Open Food Facts](https://world.openfoodfacts.org/) API
- Custom allergen rules (not just label trust)
- Flags hidden allergens by ingredient name
- Works with Hungarian product labels

## Allergens Checked

- **Dairy** (milk, casein, whey, lactic acid, butter, cream, milk powder)
- **Gluten** (wheat, barley, rye, spelt, oats)
- **Lactose**
- More coming

## Tech Stack

- React Native (Expo) — iOS & Android
- Open Food Facts API (free, no key needed)
- Custom ingredient parser

## Getting Started

```bash
npm install
npx expo start
```

## Contributing

PRs welcome. If you know allergen ingredient names in other languages, please contribute to the ingredient lists.

## License

MIT
