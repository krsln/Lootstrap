import fs from 'node:fs/promises';
import Banner from "./Banner.mjs";

/*!
  * Compiled on: 2021-07-30
  *
  * Lootstrap v21.7.30-beta.0 (https://krsln.github.io/Lootstrap/Overview)
  * Copyright 2019-2021 Qrsln
  * Licensed under MIT (https://github.com/krsln/Lootstrap/blob/master/LICENSE)
  */

const desc = Banner();
// console.log(desc);

fs.writeFile('scss/_header.scss', desc, (err) => {
    if (err) console.log(err);
    console.log("Successfully Written to File.");
}).then();