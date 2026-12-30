import { type ExtensionConfig } from "./types";


export const DEFAULT_CONFIG: ExtensionConfig = {
    world_config: {
        enabled: true,
        hide_banners: true,
        hide_windows: true,
    },
    ru_config: {
        mailru: {
            name: "Mail ru",
            hide_banners: true,
            hide_windows: true,
            hide_news: true,
            minimalism: false,
        },
        yandex: {
            name: "Yandex",
            hide_banners: true,
            hide_windows: false,
            hide_news: false,
            minimalism: false,
        }
    },
    user_settings: {
        theme: 'dark',
        language: 'ru',
    },
    extension_mode: 'active',
};