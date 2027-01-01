// Repository root, taken from this script's location, so the links work whatever folder the server starts in.
const ROOT_URL = new URL('../../../../', document.currentScript.src);

let l = '/Layout/';
let f = '/Forms/';
let c = '/Components/';
let u = '/Utilities/';

let rc = '/Colors/';

// NOTE: not created pages stay commented!
TreeItems = [
    // {
    //     Content: {Text: 'Overview', Icon: 'fa-solid fa-house'},
    //     Data: '/Overview/', Expanded: true
    // },
    // {
    //     Content: {Text: 'Anim', Icon: 'fa-solid fa-bomb'},
    //     Data: '/Anim/', Expanded: true
    // },
    {
        Content: {Text: 'R&D Color', Icon: 'fa-solid fa-folder'}, Expanded: false,
        Children: [
            {Data: rc.concat('Mixer/index'), Content: {Text: 'Color Mixer', Icon: 'fa-regular fa-file',},},
            {Data: rc.concat('Colors'), Content: {Text: 'Colors Result', Icon: 'fa-regular fa-file',},},
        ]
    },
    {
        Content: {Text: 'R&D Components', Icon: 'fa-solid fa-folder'}, Expanded: false,
        Children: [
            {Data: c.concat('Alert/Alert-basic'), Content: {Text: 'Alert-basic', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Alert/Alert-demo'), Content: {Text: 'Alert-demo', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Badge/Badge-basic'), Content: {Text: 'Badge-basic', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Badge/Badge-demo'), Content: {Text: 'Badge-demo', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Buttons/Btn-basic'), Content: {Text: 'Btn-basic', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Buttons/Btn-demo'), Content: {Text: 'Btn-demo', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Buttons/Btn-group-demo'), Content: {Text: 'Btn-group-demo', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Toasts/Toasts-basic'), Content: {Text: 'Toasts-basic', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Toasts/Toasts-demo'), Content: {Text: 'Toasts-demo', Icon: 'fa-regular fa-file',},},
        ]
    },
    {
        Content: {Text: 'R&D Forms', Icon: 'fa-solid fa-folder'}, Expanded: false,
        Children: [
            {Data: f.concat('Forms-old'), Content: {Text: 'Forms (old)', Icon: 'fa-regular fa-file',},},
        ]
    },
    // {
    //     Content: {Text: 'Layout', Icon: 'fa-solid fa-folder'}, Expanded: false,
    //     Children: [
    //         {Data: l.concat('Breakpoints'), Content: {Text: 'Breakpoints', Icon: 'fa-regular fa-file',},},
    //         {Data: l.concat('Containers'), Content: {Text: 'Containers', Icon: 'fa-regular fa-file',},},
    //         {Data: l.concat('Grid'), Content: {Text: 'Grid system', Icon: 'fa-regular fa-file',},},
    //         {Data: l.concat('Columns'), Content: {Text: 'Columns', Icon: 'fa-regular fa-file',},},
    //         {Data: l.concat('Gutters'), Content: {Text: 'Gutters', Icon: 'fa-regular fa-file',},},
    //     ]
    // },
    {
        Content: {Text: 'Forms', Icon: 'fa-solid fa-folder'}, Expanded: false,
        Children: [
            {Data: f.concat('FormControl'), Content: {Text: 'Form Control', Icon: 'fa-regular fa-file',},},
            {Data: f.concat('FormControlGroup'), Content: {Text: 'Input group', Icon: 'fa-regular fa-file',},},
            {Data: f.concat('Select'), Content: {Text: 'Select', Icon: 'fa-regular fa-file',},},
            {
                Data: f.concat('ChoiceCheckbox'),
                Content: {Text: 'Choice | Checkbox', Icon: 'fa-regular fa-file',},
            },
            {Data: f.concat('ChoiceRadio'), Content: {Text: 'Choice | Radio', Icon: 'fa-regular fa-file',},},
            {Data: f.concat('ChoiceSwitch'), Content: {Text: 'Choice | Switch', Icon: 'fa-regular fa-file',},},
            {Data: f.concat('Range'), Content: {Text: 'Range', Icon: 'fa-regular fa-file',},},
            {Data: f.concat('File'), Content: {Text: 'File', Icon: 'fa-regular fa-file',},},
        ]
    },
    {
        Content: {Text: 'Components', Icon: 'fa-solid fa-folder'}, Expanded: true,
        Children: [
            {Data: c.concat('Accordion'), Content: {Text: 'Accordion', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Alert'), Content: {Text: 'Alerts', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Avatar'), Content: {Text: 'Avatar', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Badge'), Content: {Text: 'Badge', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Breadcrumb'), Content: {Text: 'Breadcrumb', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Buttons'), Content: {Text: 'Buttons', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Button-group'), Content: {Text: 'Button group', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Close-button'), Content: {Text: 'Close button', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Calendar'), Content: {Text: 'Calendar', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Card'), Content: {Text: 'Card', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Caret'), Content: {Text: 'Caret', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Carousel'), Content: {Text: 'Carousel', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Classified'), Content: {Text: 'Classified', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Dropdowns'), Content: {Text: 'Dropdowns', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('List'), Content: {Text: 'List', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Loader'), Content: {Text: 'Loader', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Modal'), Content: {Text: 'Modal', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Navbar'), Content: {Text: 'Navbar', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('NavPills'), Content: {Text: 'Nav | Pills', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('NavTabs'), Content: {Text: 'Nav | Tabs', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Pagination'), Content: {Text: 'Pagination', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Placeholders'), Content: {Text: 'Placeholders', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Progress'), Content: {Text: 'Progress', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Rating'), Content: {Text: 'Rating', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Scrollbar'), Content: {Text: 'Scrollbar', Icon: 'fa-regular fa-file',},},
            // {Data: c.concat('Sidenav'), Content: {Text: 'Sidenav', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Spinners'), Content: {Text: 'Spinners', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Tables'), Content: {Text: 'Tables', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Timeline'), Content: {Text: 'Timeline', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Toasts'), Content: {Text: 'Toasts', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('Tooltips'), Content: {Text: 'Tooltips', Icon: 'fa-regular fa-file',},},
            {Data: c.concat('TreeView'), Content: {Text: 'TreeView', Icon: 'fa-regular fa-file',},},
        ]
    },
    {
        Content: {Text: 'Utilities', Icon: 'fa-solid fa-folder'}, Expanded: false,
        Children: [
            {Data: u.concat('API'), Content: {Text: 'API', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Background'), Content: {Text: 'Background', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Borders'), Content: {Text: 'Borders', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Colors'), Content: {Text: 'Colors', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Display'), Content: {Text: 'Display', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Filters'), Content: {Text: 'Filters', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Flex'), Content: {Text: 'Flex', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Float'), Content: {Text: 'Float', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Opacity'), Content: {Text: 'Opacity', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Overflow'), Content: {Text: 'Overflow', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Position'), Content: {Text: 'Position', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Shadows'), Content: {Text: 'Shadows', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Sizing'), Content: {Text: 'Sizing', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Spacing'), Content: {Text: 'Spacing', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Text'), Content: {Text: 'Text', Icon: 'fa-regular fa-file',},},
            {Data: u.concat('Visibility'), Content: {Text: 'Visibility', Icon: 'fa-regular fa-file',},},
        ]
    },
];

/**
 * @typedef {Object} TreeItemContent
 * @property {string} Text
 * @property {string} Icon
 */

/**
 * @typedef {Object} TreeItem
 * @property {string} [Data]
 * @property {TreeItemContent} Content
 * @property {boolean} [Expanded]
 * @property {TreeItem[]} [Children]
 */

/**
 * @returns {TreeItem[]}
 */
window.FillTreeItems = () => {
    const currentPath = window.location.pathname.replace(/\/$/, '');

    const treeItems = TreeItems.map(item => {
        const children = (item.Children ?? []).map(child => {
            const targetUrl = GetTreeItemUrl(item, child);

            const targetPath = targetUrl
                ? new URL(targetUrl, window.location.origin).pathname.replace(/\/$/, '')
                : '';

            return {
                ...child,
                Active: targetPath === currentPath
            };
        });

        return {
            ...item,
            Children: children
        };
    });

    // Open only the folder of the current page; on a page that is in no folder, keep the defaults above.
    const isCurrent = item => item.Children.some(child => child.Active);

    if (treeItems.some(isCurrent)) {
        treeItems.forEach(item => item.Expanded = isCurrent(item));
    }

    return { treeItems };
};

/**
 * @param {TreeItem} item
 * @param {TreeItem} selected
 * @returns {string}
 */
function GetTreeItemUrl(item, selected) {
    let prefix = '';

    switch (item.Content.Text) {
        case 'R&D Color':
        case 'R&D Components':
        case 'R&D Forms':
            prefix = new URL('playground', ROOT_URL).pathname;
            break;

        case 'Forms':
        case 'Components':
        case 'Utilities':
            prefix = new URL('visual-tests', ROOT_URL).pathname;
            break;

        default:
            return '';
    }

    return `${prefix}${selected.Data}.html`;
}

/**
 * @param {TreeItem} item
 * @param {TreeItem} selected
 * @returns {void}
 */
window.SelectedItems = function (item, selected) {
    const url = GetTreeItemUrl(item, selected);

    if (!url) {
        console.warn('Unknown parent:', item.Content.Text);
        return;
    }

    window.location.href = url;
};