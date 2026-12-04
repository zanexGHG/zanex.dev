export const PROJECTS = [
    {
        repo: 'zanexGHG/tripwire',
        logo: './assets/icons/tripwire.webp'
    },
    {
        repo: 'zanexGHG/Akari',
        logo: './assets/icons/akari.webp',
        url: 'https://akari.zanex.dev',
        description: 'A GPU UI renderer for Vulkan and OpenGL, built to live inside Minecraft.'
    },
    {
        repo: 'zanexGHG/quire.nvim',
        glyph: '✦'
    },
    {repo: 'zanexGHG/AreaResetter'},
    {
        placeholder: true,
        name: '???',
        description: 'something is brewing. no name, no date, no promises - check back.'
    }
];

export const STACK = [
    {
        group: 'graphics',
        items: [
            {label: 'Vulkan', icon: './assets/icons/vulkan.svg'},
            {label: 'OpenGL', icon: './assets/icons/opengl.svg'},
            {
                label: 'DirectX',
                icon: './assets/icons/microsoft-directx.svg',
                muted: true,
                video: './assets/dance.webm'
            }
        ]
    },
    {
        group: 'frontend',
        items: [
            {label: 'Vue', icon: './assets/icons/vue.svg'},
            {label: 'JavaScript', icon: './assets/icons/js.svg'},
            {label: 'HTML', icon: './assets/icons/html.svg'},
            {label: 'CSS', icon: './assets/icons/css.svg'}
        ]
    },
    {
        group: 'backend',
        items: [
            {label: 'Symfony', icon: './assets/icons/symfony.svg'},
            {label: 'Laravel', icon: './assets/icons/laravel.svg'},
            {label: 'Java', icon: './assets/icons/java.svg'},
            {label: 'C++', icon: './assets/icons/cpp.svg'},
            {label: 'PHP', icon: './assets/icons/php.svg'},
            {label: 'MariaDB', icon: './assets/icons/mariadb.svg'}
        ]
    },
    {
        group: 'systems',
        items: [
            {label: 'Linux', icon: './assets/icons/linux.webp'},
            {
                label: 'TempleOS',
                icon: './assets/icons/templeos.webp',
                sound: './assets/doctory_why_dont_you_study_an_ant.wav'
            }
        ]
    }
];

export const DOMAIN_SINCE = 2023;
export const LINKS = [
    [
        {label: 'YouTube', href: 'https://www.youtube.com/@zanexGHG', icon: './assets/icons/sites/youtube.png'},
        {label: 'Reddit', href: 'https://www.reddit.com/user/zanexGHG/', icon: './assets/icons/sites/reddit.png'},
        {label: 'Buy Me a Coffee', href: 'https://buymeacoffee.com/zanexghg', icon: './assets/icons/sites/buymeacoffee.webp'}
    ],
    [
        {label: 'cactusmod', href: 'https://cactusmod.xyz', icon: './assets/icons/sites/cactusmod.png'},
        {label: 'yuma.gg', href: 'https://yuma.gg', icon: './assets/icons/sites/yuma.webp'}
    ]
];
