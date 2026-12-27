## Lootstrap

[![Support](https://img.shields.io/badge/Patreon-whitesmoke?style=for-the-badge)](https://www.patreon.com/qrsln)
[![npm](https://img.shields.io/npm/v/@qrsln/lootstrap?style=for-the-badge)](https://www.npmjs.com/package/@qrsln/lootstrap)
[![npm](https://img.shields.io/npm/dm/@qrsln/lootstrap?style=for-the-badge)](https://npmcharts.com/compare/@qrsln/lootstrap?minimal=true)

[![Demo](https://img.shields.io/badge/Demo-Usage-orange?style=for-the-badge)](https://krsln.github.io/Lootstrap)
![GitHub top language](https://img.shields.io/github/languages/top/krsln/LootStrap?style=for-the-badge)

Lootstrap is a scss library and is still in beta! There is much to improve!

#### Usage for Angular
> angular.json

````json
{
  "styles": [
    "node_modules/@qrsln/lootstrap/dist/css/lootstrap.css"
  ]
}
````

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
