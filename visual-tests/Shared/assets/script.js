// Prism.js
const prismScript = document.createElement('script');
prismScript.src = new URL('./js/prism-init.js', document.currentScript.src).href;
document.body.appendChild(prismScript);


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

async function LoadMasterPage() {
    await Promise.all([
        LoadPartial(
            document.getElementById("Header"),
            "/Lootstrap/visual-tests/Shared/Header.html"
        ),
        LoadPartial(
            document.getElementById("Sidebar"),
            "/Lootstrap/visual-tests/Shared/Sidebar.html"
        ),
        LoadPartial(
            document.getElementById("Footer"),
            "/Lootstrap/visual-tests/Shared/Footer.html"
        )
    ]);
}

document.addEventListener("DOMContentLoaded", LoadMasterPage);
