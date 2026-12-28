## Lootstrap

[![Support](https://img.shields.io/badge/Patreon-whitesmoke?style=for-the-badge)](https://www.patreon.com/qrsln)
[![npm](https://img.shields.io/npm/v/@qrsln/lootstrap?style=for-the-badge)](https://www.npmjs.com/package/@qrsln/lootstrap)
[![npm](https://img.shields.io/npm/dm/@qrsln/lootstrap?style=for-the-badge)](https://npmcharts.com/compare/@qrsln/lootstrap?minimal=true)

[![Demo](https://img.shields.io/badge/Demo-Usage-orange?style=for-the-badge)](https://krsln.github.io/Lootstrap)
![GitHub top language](https://img.shields.io/github/languages/top/krsln/LootStrap?style=for-the-badge)

Lootstrap is a scss library and is still in beta! There is much to improve!

#### Installation

```bash
npm install @qrsln/lootstrap
```

Link the compiled stylesheet:

```html
<link rel="stylesheet" href="node_modules/@qrsln/lootstrap/dist/css/lootstrap.min.css">
```

`lootstrap-basic.min.css` is the smaller build: core, layout and utilities, without components and forms.

#### Usage for Angular
> angular.json

````json
{
  "styles": [
    "node_modules/@qrsln/lootstrap/dist/css/lootstrap.css"
  ]
}
````

#### Using the SCSS sources

This needs [Sass](https://www.npmjs.com/package/sass) (`npm install -D sass`).

```scss
@use '@qrsln/lootstrap/scss/lootstrap';
```

```bash
npx sass --load-path=node_modules styles.scss styles.css
```

To change a variable, configure it before loading the library:

```scss
@use '@qrsln/lootstrap/scss/Abstracts/variables' with ($Primary: #e11d48);
@use '@qrsln/lootstrap/scss/lootstrap';
```

#### Themes

The library has three themes: `Theme-light` (default), `Theme-dark` and `Theme-night`. Add the class to `<html>` or
`<body>` to theme the whole page. The theme does not follow the operating system setting by itself.

```html
<body class="Theme-dark">
```

To theme only a part of the page, set the background and text color on that element too:

```html
<section class="Theme-night" style="background: var(--ls-bg-surface); color: var(--ls-fg-default)">
  ...
</section>
```

#### Button ripple

Add `Btn-ripple` to a button and load the script after it (end of `body`, or with `defer`). Buttons that are on the page
when the script runs are bound automatically.

```html
<button type="button" class="Btn Btn-primary Btn-ripple">Button</button>

<script src="node_modules/@qrsln/lootstrap/dist/js/lootstrap.js"></script>
```

Buttons rendered later (for example by Angular) have to be bound by hand:

```js
import {Button} from '@qrsln/lootstrap';

Button.Impulse.install(buttonElement);  // after the element is added
Button.Impulse.destroy(buttonElement);  // before it is removed
```

The package has no TypeScript types yet. In a `strict` project, add this line to a `.d.ts` file:

```ts
declare module '@qrsln/lootstrap';
```
