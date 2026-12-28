
const AD_SELECTORS = [
  '.tgb-wrapper__trap',
  'div[class*="tgb-wrapper"]',
  '.mailru-visibility-check',
  'div[id^="trg-b-"]',
  'div[id^="yandex_ad_"]',
];


export function findAndHideAds(root: ParentNode = document): number {

    let foundCount = 0;

    AD_SELECTORS.forEach((selector) => {
        const elements = root.querySelectorAll<HTMLElement>(selector);

        elements.forEach((el) => {
            const target = el.closest<HTMLElement>('.tgb-wrapper__trap') || el;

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

findAndHideAds();

const observer = new MutationObserver((mutations) => {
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


