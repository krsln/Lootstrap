'use strict';

const mapConfig = {
    inline: false,
    annotation: true,
    sourcesContent: true
};

export default context => {
    return {
        map: context.file.dirname.includes('examples') ? false : mapConfig,
        plugins: {
            // include whatever plugins you want
            // but make sure you install these via yarn or npm!

            autoprefixer: {
                cascade: false,
                flexbox: 'no-2009', // flexbox (boolean|string): should Autoprefixer add prefixes for flexbox properties. With "no-2009" value
            },
        }
    };
}
