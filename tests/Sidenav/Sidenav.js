let Backdrop = true;
let Expanded = true;
let Mode = 'Side'; // "Over" | "Side" | "Push"

const radios = document.form1.SidenavMode;
const divBackdrop = document.getElementsByClassName('Sidenav-backdrop')[0];
const divSidenav = document.getElementsByClassName('Sidenav')[0];
const divSidenavContent = document.getElementsByClassName('Sidenav-content')[0];
const divSidenavContainer = document.getElementsByClassName('Sidenav-container')[0];

document.addEventListener("DOMContentLoaded", function () {
    // Code to be executed when the DOM is ready
    ChangeTheme('Light');
    Set();
});

function Toggle() {
    Expanded = !Expanded;
    console.log(Expanded);
    Set();
}

function Set() {
    if (Expanded) {
        divSidenavContainer.classList.add('Opened');

        if (Backdrop) {
            divBackdrop.classList.add('Active');
        } else {
            divBackdrop.classList.remove('Active');
        }

    } else {
        divSidenavContainer.classList.remove('Opened');
        divBackdrop.classList.remove('Active');
        divSidenavContent.style.cssText = '';
    }

    if (Backdrop && Mode !== 'Side') {
        divBackdrop.style.cssText = 'display:block;';
    } else {
        divBackdrop.style.cssText = 'display:none;';
    }

    // Modes
    divSidenav.classList.remove('Sidenav-mode-side');
    divSidenav.classList.remove('Sidenav-mode-over');
    divSidenav.classList.remove('Sidenav-mode-push');
    if (Mode === 'Side') {
        divSidenav.classList.add('Sidenav-mode-side');
    } else if (Mode === 'Over') {
        divSidenav.classList.add('Sidenav-mode-over');
    } else if (Mode === 'Push') {
        divSidenav.classList.add('Sidenav-mode-push');
    }
}

document.getElementById('chkBackdrop')
    .addEventListener('change', (event) => {
        Backdrop = event.currentTarget.checked;

        if (Backdrop && Mode !== 'Side') {
            divBackdrop.style.cssText = 'display:block;';
        } else {
            divBackdrop.style.cssText = 'display:none;';
        }
        Set();
    });


function ModeChanged(src) {
    Mode = src.value;
    console.log('ModeChanged', src.value);

    Set();
}

function BackdropClicked() {
    console.log('Backdrop Clicked');
    Expanded = false;
    Set();
    divBackdrop.classList.remove('Sidenav-shown');
}

// Fixed
function Fixed(event) {
    if (event.innerText === 'to Fixed') {
        event.innerText = 'to Regular';
        divSidenavContainer.classList.add('Sidenav-fixed');
    } else {
        divSidenavContainer.classList.remove('Sidenav-fixed');
        event.innerText = 'to Fixed';
    }
}

const btnThemeDark = document.getElementById('btnThemeDark');
const btnThemeLight = document.getElementById('btnThemeLight');

function ChangeTheme(theme) {
    console.log('ChangeTheme', theme);

    if (theme === 'Dark') {
        document.body.classList.add('Theme-dark');
        document.body.classList.remove('Theme-light');
        btnThemeLight.style.cssText = 'display:block;';
        btnThemeDark.style.cssText = 'display:none;';
    } else {
        document.body.classList.add('Theme-light');
        document.body.classList.remove('Theme-dark');
        btnThemeDark.style.cssText = 'display:block;';
        btnThemeLight.style.cssText = 'display:none;';
    }
}