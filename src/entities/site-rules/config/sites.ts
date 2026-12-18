import type { SiteConfig } from "../models/types";

export const SITES_CONFIG: SiteConfig[] = [

    {
        id: 'mailru',
        name: 'Mail.ru',
        domain: 'mail.ru',
        selectors: ['[data-testid="ad-block"]', '.trg-b-banner'],
        keywords: ['служба по контракту', 'военная служба'],
    },

    {
        id: 'yandex',
        name: 'Yandex',
        domain: 'ya.ru',
        selectors: ['[data-testid="ad-block"]', '.trg-b-banner'],
        keywords: ['служба по контракту', 'военная служба'],
    }

];