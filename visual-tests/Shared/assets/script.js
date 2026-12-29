// Location of this script.
const SCRIPT_URL = document.currentScript.src;
const SHARED_URL = new URL('../', SCRIPT_URL);

// Dynamically load scripts in the required order.
function LoadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Failed to load: ${src}`));
        document.head.appendChild(script);
    });
}

// Prism.js, Sidebar.js and Alpine.js.
Promise.all([
    LoadScript(new URL('./js/prism-init.js', SCRIPT_URL).href),
    LoadScript(new URL('./js/sidebar.js', SCRIPT_URL).href)
])
    .then(() => LoadScript(
        'https://cdn.jsdelivr.net/npm/alpinejs@3.14.9/dist/cdn.min.js'
    ))
    .catch(console.error);


function SetBaseURL(container, baseURL) {
    container.querySelectorAll("[href], [src]").forEach(element => {
        ["href", "src"].forEach(attribute => {
            const value = element.getAttribute(attribute);

            if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(value)) {
                return;
            }

            element.setAttribute(
                attribute,
                new URL(value, baseURL).href
            );
        });
    });
}

async function LoadPartial(element, url) {
    const partialURL = new URL(url, window.location.href);
    const response = await fetch(partialURL);

    if (!response.ok) {
        throw new Error(`Failed to load: ${partialURL.href}`);
    }

    element.innerHTML = await response.text();

    SetBaseURL(element, partialURL);
}

async function LoadPartialInto(id, file) {
    const element = document.getElementById(id);

    // Pages are free to omit a placeholder.
    if (!element) {
        return;
    }

    try {
        await LoadPartial(element, new URL(file, SHARED_URL));
    } catch (error) {
        console.error(error);
        element.textContent = `[${id}: failed to load ${file}]`;
    }
}

async function LoadMasterPage() {
    await Promise.all([
        LoadPartialInto("Header", "Header.html"),
        LoadPartialInto("Sidebar", "Sidebar.html"),
        LoadPartialInto("Footer", "Footer.html")
    ]);
}

document.addEventListener("DOMContentLoaded", LoadMasterPage);
