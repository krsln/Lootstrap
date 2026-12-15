/**
 * Linearly interpolates between two RGB color arrays based on a specified weight percentage.
 * Mirrors the behavior of Sass's `color.mix($color1, $color2, $weight)` function for opaque RGB values.
 *
 * @param {[number, number, number]} color1 - The primary RGB color tuple `[r, g, b]`, with channel values in the range.
 * @param {[number, number, number]} color2 - The secondary RGB color tuple `[r, g, b]`, with channel values in the range.
 * @param {number} [weight=50] - The percentage contribution of `color1` in the mix, clamped between 0 and 100.
 * @returns {[number, number, number]} A new RGB color tuple `[r, g, b]` containing the unrounded interpolated channel values.
 *
 * @example
 * // Mix 75% red with 25% blue
 * const mixed = mixRgb([255, 0, 0], [0, 0, 255], 75);
 * // returns [191.25, 0, 63.75]
 */
function mixRgb(color1, color2, weight = 50) {
    const clampedWeight = Math.min(100, Math.max(0, weight));
    const p = clampedWeight / 100;

    return color1.map((channel, i) =>
        channel * p + color2[i] * (1 - p)
    );
}


// ============================================================
// Source colors
// ============================================================

// _Bootstrap.scss → $bs-6-*
const BS6 = {
    Primary: [0, 135, 254],
    Secondary: [171, 178, 184],
    Success: [0, 177, 90],
    Danger: [230, 40, 69],
    Warning: [255, 201, 0],
    Info: [0, 180, 248],
    Light: [246, 247, 248],
    Dark: [23, 26, 29],
};

// _MDBootstrap.scss → $mdb-mixed-*
const MDB_MIXED = {
    Primary: mixRgb([59, 113, 202], [18, 102, 241], 50),
    Secondary: [159, 166, 178],
    Success: mixRgb([20, 164, 77], [0, 183, 74], 50),
    Danger: mixRgb([220, 76, 100], [249, 49, 84], 50),
    Warning: mixRgb([228, 161, 27], [255, 169, 0], 50),
    Info: mixRgb([84, 180, 211], [57, 192, 237], 50),
    Light: [251, 251, 251],
    Dark: mixRgb([51, 45, 45], [38, 38, 38], 50),
};

// _Mui.scss → $mui-l-main-*
const MUI = {
    Primary: [25, 118, 210],
    Secondary: [156, 39, 176],
    Success: [46, 125, 50],
    Danger: [211, 47, 47],
    Warning: [237, 108, 2],
    Info: [2, 136, 209],
    Light: null,
    Dark: null,
};

// _Primer.scss → $pr-* (light)
const PRIMER = {
    Primary: [130, 80, 223],
    Secondary: [191, 57, 137],
    Success: [31, 136, 61],
    Danger: [207, 34, 46],
    Warning: [154, 103, 0],
    Info: [9, 105, 218],
    Light: [246, 248, 250],
    Dark: [36, 41, 47],
};

const NAMES = [
    "Primary",
    "Secondary",
    "Success",
    "Danger",
    "Warning",
    "Info",
    "Light",
    "Dark"
];

// Night is kept constant because it is not part of the current calculation engine.
const NIGHT = [18, 18, 18];

// Fixation targets (_choosing-color.scss)
const FIXATION_TARGET = {
    Primary: "black",
    Secondary: "white",
    Success: "black",
    Danger: "black",
    Warning: "white",
    Info: "white",
    Light: null,
    Dark: null,
};

// ============================================================
// Default weights
// ============================================================

const DEFAULTS = {

    // Step 1: weight of BS6 (MDB = 100 - weight)
    1: {
        Primary: 50,
        Secondary: 10,
        Success: 50,
        Danger: 50,
        Warning: 50,
        Info: 50,
        Light: 50,
        Dark: 50
    },

    // Step 2: weight of previous (MUI = 100 - weight)
    2: {
        Primary: 50,
        Secondary: 50,
        Success: 50,
        Danger: 50,
        Warning: 50,
        Info: 50
    },

    // Step 3: weight of previous (Primer = 100 - weight)
    3: {
        Primary: 20,
        Secondary: 50,
        Success: 50,
        Danger: 50,
        Warning: 50,
        Info: 50,
        Light: 50,
        Dark: 50
    },

    // Step 4: weight of previous (black|white = 100 - weight)
    4: {
        Primary: 90,
        Secondary: 90,
        Success: 87,
        Danger: 93,
        Warning: 90,
        Info: 81
    }
};

// Operations enabled in SCSS
const DEFAULT_ENABLED = {
    1: {
        Primary: true,
        Secondary: true,
        Success: true,
        Danger: true,
        Warning: true,
        Info: true,
        Light: true,
        Dark: true
    },

    2: {
        Primary: true,
        Secondary: false,
        Success: true,
        Danger: true,
        Warning: false,
        Info: true
    },

    3: {
        Primary: true,
        Secondary: false,
        Success: true,
        Danger: true,
        Warning: false,
        Info: false,
        Light: true,
        Dark: true
    }
};

const weights = JSON.parse(JSON.stringify(DEFAULTS));
const enabled = JSON.parse(JSON.stringify(DEFAULT_ENABLED));

// ============================================================
// Color utilities
// ============================================================

function rgbToHex(rgb) {
    return "#" + rgb.map(v =>
        Math.max(0, Math.min(255, Math.round(v)))
            .toString(16)
            .padStart(2, "0")
    ).join("");
}

function rgbStr(rgb) {
    return `rgb(${rgb.map(Math.round).join(", ")})`;
}

function roundRgb(rgb) {
    return rgb.map(Math.round);
}

function getTarget(name) {
    return FIXATION_TARGET[name] === "black"
        ? [0, 0, 0]
        : [255, 255, 255];
}

// ============================================================
// Cascade calculation
// ============================================================

function computeAll() {

    // STEP 1: Bootstrap + MDBootstrap
    const step1 = {};

    NAMES.forEach(name => {
        step1[name] = mixRgb(
            BS6[name],
            MDB_MIXED[name],
            weights[1][name]
        );
    });

    // STEP 2: STEP 1 + MUI
    const step2 = {...step1};

    NAMES.forEach(name => {
        if (MUI[name] && enabled[2][name]) {
            step2[name] = mixRgb(
                step1[name],
                MUI[name],
                weights[2][name]
            );
        }
    });

    // STEP 3: STEP 2 + Primer
    const step3 = {...step2};

    NAMES.forEach(name => {
        if (PRIMER[name] && enabled[3][name]) {
            step3[name] = mixRgb(
                step2[name],
                PRIMER[name],
                weights[3][name]
            );
        }
    });

    // STEP 4: Fixation
    // Two consecutive color.mix operations in SCSS.
    const final = {...step3};

    NAMES.forEach(name => {

        if (
            FIXATION_TARGET[name] !== null &&
            FIXATION_TARGET[name] !== undefined
        ) {

            const target = getTarget(name);
            const weight = weights[4][name];

            const firstMix = mixRgb(
                step3[name],
                target,
                weight
            );

            const secondMix = mixRgb(
                firstMix,
                target,
                weight
            );

            // Apply Color-Round-RGB only after the second mix.
            final[name] = roundRgb(secondMix);
        }
    });

    return {step1, step2, step3, final};
}

// ============================================================
// UI - Lootstrap List
// ============================================================

function buildStepCard(stepNum, title, desc, availableNames, isFinal = false) {

    const card = document.createElement("div");
    card.className = "Card" + (isFinal ? " MT-3" : "");
    card.dataset.step = stepNum;

    const body = document.createElement("div");
    body.className = "Card-body";

    const header = document.createElement("h5");
    header.className = "Card-title";
    header.textContent = `Step-${stepNum} ${title}`;

    const headerDesc = document.createElement("p");
    headerDesc.className = "Card-text";
    headerDesc.textContent = desc;

    body.append(header, headerDesc);

    // Lootstrap List
    const list = document.createElement("div");
    list.className = "List Color-mixer-list";

    NAMES.forEach(name => {

        const available = availableNames.includes(name);

        const isActive = isFinal
            ? FIXATION_TARGET[name] !== null
            : available && enabled[stepNum][name];

        const isDisabled = !available;

        // ----------------------------------------------------
        // List-item
        // ----------------------------------------------------

        const item = document.createElement("div");
        item.className = "List-item";

        if (isActive) {
            // item.classList.add("Active");
        }

        if (isDisabled) {
            item.classList.add("Disabled");
        }

        if (!isActive && !isDisabled) {
            item.classList.add("Mix-inactive");
        }

        item.dataset.name = name;
        item.dataset.step = stepNum;

        // ----------------------------------------------------
        // Row
        // ----------------------------------------------------

        const row = document.createElement("div");
        row.className = "Row";

        // ====================================================
        // COLUMN 1 - Color name + checkbox
        // ====================================================

        const nameCol = document.createElement("div");
        nameCol.className = "Col-2";

        const nameText = document.createElement("span");
        nameText.className = "Color-name";
        nameText.textContent = name;

        nameCol.appendChild(nameText);

        if (!isFinal && stepNum > 1 && available) {

            const toggle = document.createElement("label");
            toggle.className = "Mix-toggle";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "Form-check-input";
            checkbox.checked = enabled[stepNum][name];

            checkbox.dataset.toggleStep = stepNum;
            checkbox.dataset.name = name;

            const labelText = document.createElement("span");
            labelText.textContent = "Mix enabled";

            toggle.append(checkbox, labelText);
            nameCol.appendChild(toggle);

        } else {

            const status = document.createElement("small");
            status.className = "Color-status";

            status.textContent = isFinal
                ? (isActive ? "Fixation enabled" : "Fixation not applied")
                : (available ? "Mix enabled" : "Source unavailable");

            nameCol.appendChild(status);
        }

        row.appendChild(nameCol);

        // ====================================================
        // COLUMN 2 - Slider
        // ====================================================

        const sliderCol = document.createElement("div");
        sliderCol.className = "Col-7";

        const sliderArea = document.createElement("div");
        sliderArea.className = "Slider-area";

        let sliderAvailable = false;

        if (available && !isFinal) {

            sliderAvailable = true;

            const w = weights[stepNum][name];

            const leftLabel = stepNum === 1
                ? "Bootstrap 6"
                : "Previous result";

            const rightLabel = stepNum === 1
                ? "MDBootstrap"
                : stepNum === 2
                    ? "MUI"
                    : "Primer";

            sliderArea.innerHTML = `
                    <div class="slider-labels">
                        <span>${leftLabel}</span>
                        <strong id="w${stepNum}-${name}">${w}%</strong>
                        <span>${rightLabel}</span>
                    </div>
                `;

        } else if (isFinal && FIXATION_TARGET[name] !== null) {

            sliderAvailable = true;

            const w = weights[4][name];
            const target = FIXATION_TARGET[name];

            sliderArea.innerHTML = `
                    <div class="slider-labels">
                        <span>Previous result</span>
                        <strong id="w4-${name}">${w}%</strong>
                        <span>${target}</span>
                    </div>
                `;

        } else {

            const info = document.createElement("small");
            info.className = "Color-status";

            info.textContent = isFinal
                ? "Fixation not applied"
                : "Color not available in this source";

            sliderArea.appendChild(info);
        }

        if (sliderAvailable) {

            const slider = document.createElement("input");
            // slider.className = "Form-range";

            slider.type = "range";
            slider.min = 0;
            slider.max = 100;

            slider.value = isFinal
                ? weights[4][name]
                : weights[stepNum][name];

            slider.dataset.step = isFinal ? 4 : stepNum;
            slider.dataset.name = name;

            slider.disabled = !isActive;

            sliderArea.appendChild(slider);
        }

        sliderCol.appendChild(sliderArea);
        row.appendChild(sliderCol);

        // ====================================================
        // COLUMN 3 - Preview
        // ====================================================

        const previewCol = document.createElement("div");
        previewCol.className = "Col-3";

        const preview = document.createElement("div");
        preview.className = "Color-preview";

        const swatch = document.createElement("div");
        swatch.className = "Ex-sq Shadow Color-swatch";
        swatch.id = `swatch-${stepNum}-${name}`;

        const hexCode = document.createElement("div");
        hexCode.className = "hex-code";

        const hex = document.createElement("span");
        hex.id = `hex-${stepNum}-${name}`;
        hex.textContent = "#------";

        const rgb = document.createElement("span");
        rgb.className = "rgb";
        rgb.id = `rgb-${stepNum}-${name}`;

        hexCode.append(hex, rgb);
        preview.append(swatch, hexCode);

        previewCol.appendChild(preview);
        row.appendChild(previewCol);

        // ----------------------------------------------------
        // Append
        // ----------------------------------------------------

        item.appendChild(row);
        list.appendChild(item);
    });

    body.appendChild(list);
    card.appendChild(body);

    return card;
}

// ============================================================
// Theme Preview UI
// ============================================================

function buildThemePreview() {

    const container = document.getElementById("themePreview");

    container.innerHTML = "";

    // Calculated theme colors
    const previewNames = [...NAMES];

    // Night is not included in the calculation engine.
    // Show its current fixed color in the preview as well.
    previewNames.push("Night");

    previewNames.forEach(name => {

        // COLUMN - Swatch + HEX + RGB
        const valueCol = document.createElement("div");
        valueCol.className = "Col-6 Col-lg-2 Col-md-3";

        const value = document.createElement("div");
        value.className = "Theme-preview-value";

        const swatch = document.createElement("div");
        swatch.className = "Ex-sq Shadow";
        swatch.id = `preview-swatch-${name}`;

        const codes = document.createElement("div");
        codes.className = "Theme-preview-codes";

        const color = document.createElement("span");
        color.id = `preview-color-${name}`;
        color.textContent = `${name}`;

        const hex = document.createElement("span");
        hex.id = `preview-hex-${name}`;
        hex.textContent = "#------";

        const rgb = document.createElement("span");
        rgb.className = "Theme-preview-rgb";
        rgb.id = `preview-rgb-${name}`;
        rgb.textContent = "rgb(---, ---, ---)";

        codes.append(color, hex, rgb);
        value.append(swatch, codes);
        valueCol.appendChild(value);

        container.appendChild(valueCol);
    });
}

// ============================================================
// UI
// ============================================================

function buildUI() {

    const pipeline = document.getElementById("pipeline");

    pipeline.innerHTML = "";

    pipeline.appendChild(buildStepCard(
        1,
        "Bootstrap 6 + MDBootstrap",
        "color.mix(BS6, MDB, weight)",
        NAMES
    ));

    pipeline.appendChild(buildStepCard(
        2,
        "Step-1 result + MUI",
        "color.mix(previous, MUI, weight)",
        Object.keys(MUI).filter(n => MUI[n] !== null)
    ));

    pipeline.appendChild(buildStepCard(
        3,
        "Step-2 result + Primer",
        "color.mix(previous, Primer, weight)",
        Object.keys(PRIMER)
    ));

    pipeline.appendChild(buildStepCard(
        4,
        "Fixation (black / white)",
        "Two consecutive color.mix operations + Color-Round-RGB",
        NAMES,
        true
    ));

    // ========================================================
    // Slider events
    // ========================================================

    pipeline.querySelectorAll('input[type="range"]').forEach(slider => {

        slider.addEventListener("input", event => {

            const step = Number(event.target.dataset.step);
            const name = event.target.dataset.name;

            weights[step][name] = Number(event.target.value);

            const label = document.getElementById(
                `w${step}-${name}`
            );

            if (label) {
                label.textContent = event.target.value + "%";
            }

            updatePreviews();
        });
    });

    // ========================================================
    // Mix toggle events
    // ========================================================

    pipeline.querySelectorAll("[data-toggle-step]").forEach(checkbox => {

        checkbox.addEventListener("change", event => {

            const step = Number(event.target.dataset.toggleStep);
            const name = event.target.dataset.name;

            const item = event.target.closest(".List-item");

            enabled[step][name] = event.target.checked;

            // List-item state
            // item.classList.toggle("Active", event.target.checked);

            item.classList.toggle(
                "Mix-inactive",
                !event.target.checked
            );

            // Slider state
            const slider = item.querySelector('input[type="range"]');

            if (slider) {
                slider.disabled = !event.target.checked;
            }

            updatePreviews();
        });
    });
}

// ============================================================
// Previews update
// ============================================================

function updatePreviews() {

    const {step1, step2, step3, final} = computeAll();

    const results = {
        1: step1,
        2: step2,
        3: step3,
        4: final
    };

    // --------------------------------------------------------
    // Step previews
    // --------------------------------------------------------

    [1, 2, 3, 4].forEach(step => {

        NAMES.forEach(name => {

            const rgb = results[step][name];
            const hex = rgbToHex(rgb);

            const swatch = document.getElementById(
                `swatch-${step}-${name}`
            );

            const hexEl = document.getElementById(
                `hex-${step}-${name}`
            );

            const rgbEl = document.getElementById(
                `rgb-${step}-${name}`
            );

            if (swatch) swatch.style.background = hex;
            if (hexEl) hexEl.textContent = hex;
            if (rgbEl) rgbEl.textContent = rgbStr(rgb);
        });
    });

    // --------------------------------------------------------
    // SCSS output
    // --------------------------------------------------------

    let scss = "$ls-theme-colors-new: (\n";

    NAMES.forEach(name => {

        const rgb = final[name];

        scss += `    "${name}" : rgb(${rgb.join(", ")}),  // ${rgbToHex(rgb)}\n`;
    });

    scss += ") !default;";

    document.getElementById("scssOutput").textContent = scss;

    // --------------------------------------------------------
    // Theme Color Preview
    // --------------------------------------------------------

    NAMES.forEach(name => {

        const rgb = final[name];
        const hex = rgbToHex(rgb);

        const bar = document.getElementById(
            `preview-bar-${name}`
        );

        const swatch = document.getElementById(
            `preview-swatch-${name}`
        );

        const hexEl = document.getElementById(
            `preview-hex-${name}`
        );

        const rgbEl = document.getElementById(
            `preview-rgb-${name}`
        );

        if (bar) {
            bar.style.backgroundColor = hex;
        }

        if (swatch) {
            swatch.style.backgroundColor = hex;
        }

        if (hexEl) {
            hexEl.textContent = hex;
        }

        if (rgbEl) {
            rgbEl.textContent = rgbStr(rgb);
        }
    });

    // --------------------------------------------------------
    // Night - Fixed color
    // --------------------------------------------------------

    const nightHex = rgbToHex(NIGHT);

    const nightBar = document.getElementById("preview-bar-Night");
    const nightSwatch = document.getElementById("preview-swatch-Night");
    const nightHexEl = document.getElementById("preview-hex-Night");
    const nightRgbEl = document.getElementById("preview-rgb-Night");

    if (nightBar) {
        nightBar.style.backgroundColor = nightHex;
    }

    if (nightSwatch) {
        nightSwatch.style.backgroundColor = nightHex;
    }

    if (nightHexEl) {
        nightHexEl.textContent = nightHex;
    }

    if (nightRgbEl) {
        nightRgbEl.textContent = rgbStr(NIGHT);
    }

    // --------------------------------------------------------
    // Dynamic CSS Style
    // --------------------------------------------------------

    updateStyle();
}

function updateStyle() {

    const {final} = computeAll();

    let rnd = ".Test-Lootstrap-rnd {\n";

    NAMES.forEach(name => {

        const textColor = ["Secondary", "Warning", "Info", "Light"].includes(name)
            ? "0%"
            : "100%";

        rnd += `    .${name}{ color: hsl(0, 0%, ${textColor}); background-color: ${rgbToHex(final[name])};}\n`;
    });

    rnd += "}";

    document.getElementById("rndThemeStyle").textContent = rnd;
}

// ============================================================
// Reset
// ============================================================

function reset() {

    Object.keys(DEFAULTS).forEach(step => {

        Object.keys(DEFAULTS[step]).forEach(name => {
            weights[step][name] = DEFAULTS[step][name];
        });
    });

    Object.keys(DEFAULT_ENABLED).forEach(step => {

        Object.keys(DEFAULT_ENABLED[step]).forEach(name => {
            enabled[step][name] = DEFAULT_ENABLED[step][name];
        });
    });

    buildUI();
    updatePreviews();
}

// ============================================================
// Copy
// ============================================================

function showToast(message = "Copied") {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.remove("Invisible");
    toast.classList.add("Visible");

    setTimeout(() => {
        toast.classList.remove("Visible");
        toast.classList.add("Invisible");
    }, 1700);
}

document.getElementById("resetBtn").addEventListener("click", reset);

document.getElementById("copyScss").addEventListener("click", async () => {

    await navigator.clipboard.writeText(
        document.getElementById("scssOutput").textContent
    );

    showToast("SCSS copied");
});

document.getElementById("copyCss").addEventListener("click", async () => {

    const {final} = computeAll();

    let css = ":root {\n";

    NAMES.forEach(name => {

        css += `    --ls-${name.toLowerCase()}: ${rgbToHex(final[name])};\n`;

    });

    css += "}";

    await navigator.clipboard.writeText(css);

    showToast("CSS variables copied");
});

// ============================================================
// Initialize
// ============================================================

buildUI();
buildThemePreview();
updatePreviews();