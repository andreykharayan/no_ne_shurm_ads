
const AD_SELECTORS = [
    '.tgb-wrapper__trap',
    'div[class*="tgb-wrapper"]',
    '.mailru-visibility-check',
    'div[id^="trg-b-"]',
    'div[id^="yandex_ad_"]',
    'article[data-testid="card-rtb"]',
    'article[aria-label="Карточка рекламы"]',
    'article[class*="card_rtb"]',
    '[data-testid="card-rtb-ad"]',


    '.letter-list-item-adv',
    'div[class*="letter-list-item-adv"]',

];

let observer: MutationObserver | null = null

export function findAndHideAds(root: ParentNode = document): number {

    let foundCount = 0;

    AD_SELECTORS.forEach((selector) => {
        const elements = root.querySelectorAll<HTMLElement>(selector);

        elements.forEach((el) => {
            const target = el.closest<HTMLElement>(
                `.tgb-wrapper__trap, .tgb-wrapper__container, 
                article[data-testid="card-rtb"], article[class*="card_rtb"],
                .letter-list-item-adv`
            ) || el;

            console.log(target);

            if (target.dataset.adChecked !== "true") {
                target.dataset.adChecked = 'true';
                target.style.setProperty('display', 'none', 'important');
                foundCount += 1;
            }
        });
    });

    if (foundCount > 0) {
        console.log(`[Extension] Найдено рекламных блоков: ${foundCount}`);
    }

    return foundCount;

}

function showHiddenAds() {
    document.querySelectorAll<HTMLElement>('[data-ad-checked="true"]').forEach((el) => {
        el.style.removeProperty('display');
        delete el.dataset.adChecked;
    });
}


function toggleBannerBlocker(isEnabled: boolean) {
    
    if (isEnabled) {
        findAndHideAds();
    }

    if (!observer) {
        observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.addedNodes.length > 0) {
                    findAndHideAds();
                    break;
                }
            }
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
        });

    } else {
        observer?.disconnect();
        observer = null;
        showHiddenAds();
    }

}

chrome.storage?.local.get(['mailruHideAdBanners'], (res) => {
    toggleBannerBlocker(Boolean(res.mailruHideAdBanners));
});

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.mailruHideAdBanners) {
        toggleBannerBlocker(Boolean(changes.mailruHideAdBanners.newValue));
    }
});



