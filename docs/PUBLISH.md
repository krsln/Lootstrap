https://www.npmjs.com/package/clean-css-cli  
https://www.npmjs.com/package/sass  
https://sass-lang.com/documentation/cli/dart-sass  
https://github.com/postcss/autoprefixer  
https://github.com/twbs/rfs

### SassDoc

http://sassdoc.com/getting-started/

### Publishing

```shell
npm login
#  Username: me
#  Password:
#  Email: (this IS public) dev_*@gmail.com
npm whoami
#  me


npm view {{package}} versions
npm view @qrsln/lootstrap versions

# check
npm run dist
npm pack --dry-run

npm publish --tag beta --access public  
npm publish --access public  

```

### npm-run-all

https://www.npmjs.com/package/npm-run-all

```
npm i npm-run-all

Before: npm run clean && npm run build:css && npm run build:js && npm run build:html
After: npm-run-all clean build:*
```

# diff
```shell
git diff master...feature/from-2026-12-15 > ~/Downloads/lootstrap.diff

```