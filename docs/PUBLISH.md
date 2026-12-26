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

# check without publishing (keeps the current version)
npm run release-build
npm pack --dry-run

# publish: each command sets the version, builds and publishes
npm run p:beta   # YY.M.D-beta.N, tag: beta
npm run p:live   # YY.M.D, tag: latest

# then commit package.json, scss/_header.scss and dist/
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