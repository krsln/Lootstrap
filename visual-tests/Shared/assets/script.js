// Location of this script (document.currentScript is only available while the script is first evaluated).
const SCRIPT_URL = document.currentScript.src;
// Shared/ folder, derived from the script location so no server root or folder name is hard-coded.
const SHARED_URL = new URL('../', SCRIPT_URL);

// Prism.js
const prismScript = document.createElement('script');
prismScript.src = new URL('./js/prism-init.js', SCRIPT_URL).href;
document.body.appendChild(prismScript);

// sidebar.js
const sidebarScript = document.createElement('script');
sidebarScript.src = new URL('./js/sidebar.js', SCRIPT_URL).href;
document.body.appendChild(sidebarScript);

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
