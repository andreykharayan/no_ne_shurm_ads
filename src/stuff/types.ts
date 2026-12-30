
export type ListOfRuSites = 'mailru' | 'yandex' | 'vk';

export type ExtensionMode = 'active' | 'paused';
export type ThemeMode = 'dark' | 'light';

export interface RuSiteFilters {
    name?: string;
    hide_banners: boolean;
    hide_windows: boolean;
    hide_news?: boolean;
    minimalism: boolean;
}

export interface ExtensionConfig {
    world_config: {
        enabled: boolean;
        hide_banners: boolean;
        hide_windows: boolean;
    };

    ru_config: {
        mailru: RuSiteFilters;
        yandex: RuSiteFilters;
    };

    user_settings: {
        theme: ThemeMode;
        language: 'ru' | 'en';
    };

    extension_mode: ExtensionMode;
}