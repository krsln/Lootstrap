(() => {
    const scripts = [
        'https://cdn.jsdelivr.net/npm/prismjs@1/prism.min.js',
        'https://cdn.jsdelivr.net/npm/prismjs@1/components/prism-scss.min.js',
        'https://cdn.jsdelivr.net/npm/prismjs@1/plugins/toolbar/prism-toolbar.min.js',
        'https://cdn.jsdelivr.net/npm/prismjs@1/plugins/line-numbers/prism-line-numbers.min.js',
        'https://cdn.jsdelivr.net/npm/prismjs@1/plugins/copy-to-clipboard/prism-copy-to-clipboard.min.js'
    ];

    async function initialize() {
        // Load Prism and plugins sequentially.
        for (const src of scripts) {
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');

                script.src = src;
                script.onload = resolve;
                script.onerror = () => reject(
                    new Error(`Failed to load: ${src}`)
                );

                document.head.appendChild(script);
            });
        }

        // Language label.
        Prism.plugins.toolbar.registerButton(
            'language-label',
            function (env) {
                const label = document.createElement('span');

                label.textContent = env.language.toUpperCase();
                // label.className = 'code-language-label';

                return label;
            }
        );

        // Remove structural whitespace from code blocks.
        document.querySelectorAll('pre > code').forEach(code => {
            code.textContent = code.textContent
                .replace(/^\r?\n/, '')
                .replace(/\r?\n[ \t]*$/, '');
        });

        // Highlight code blocks.
        Prism.highlightAll();
    }

    initialize().catch(console.error);
})();
