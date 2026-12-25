(() => {
  'use strict';

  /*
   * Пегас (Moodle) сам создаёт модальное окно MAX и добавляет класс .show.
   * CSS уже скрывает его, а этот скрипт штатно нажимает кнопку закрытия,
   * чтобы Moodle убрал .modal-open с <body> и вернул прокрутку страницы.
   * Обычный клик (а не удаление узлов из DOM) оставляет все внутренние
   * обработчики Moodle/Bootstrap согласованными.
   *
   * На Деканате кроме старого #modal.modal (скрывается CSS) используется
   * обфусцированная плашка со случайными именами тегов и классов, закрытым
   * Shadow DOM, картинками в data:image/png и нативным <dialog>.showModal().
   * Для неё работают два независимых слоя обнаружения:
   *   1. Сигнатура inline-скрипта (/auth/max/ напрямую или через atob).
   *   2. Структурная проверка закрытого Shadow DOM через openOrClosedShadowRoot.
   */
  const MODAL_SELECTOR = '.modal[data-region="modal-container"]';
  const MAX_LINK_SELECTOR = 'a[href*="/auth/max/"]';
  const CLOSE_SELECTOR = '[data-action="hide"]';

  const MAX_AUTH_PATH = '/auth/max/';
  const ATOB_CALL_RE = /\batob\s*\(\s*(['"])([A-Za-z0-9+/=\s]+)\1\s*\)/g;
  const HOST_NAME_RE = /["']host["']\s*:\s*["']([a-z][a-z0-9]*-[a-z0-9-]+)["']/i;
  const VALID_CUSTOM_TAG_RE = /^[a-z][a-z0-9]*-[a-z0-9-]+$/i;

  // Закрытые (и уже обработанные) окна и хост-элементы, чтобы не трогать их повторно.
  const dismissed = new WeakSet();
  const knownShadowHosts = new Set();
  const hiddenHostTags = new Set();
  let hideStyleEl = null;

  function getClosedShadowRoot(el) {
    try {
      if (
        typeof chrome !== 'undefined' &&
        chrome.dom &&
        typeof chrome.dom.openOrClosedShadowRoot === 'function'
      ) {
        const root = chrome.dom.openOrClosedShadowRoot(el);
        if (root) {
          return root;
        }
      }
    } catch (_) {
      // Игнорируем недоступность API на конкретном элементе/браузере.
    }

    try {
      if (el.openOrClosedShadowRoot) {
        return el.openOrClosedShadowRoot;
      }
    } catch (_) {
      // Firefox content-script API.
    }

    return el.shadowRoot || null;
  }

  function hideHostTag(tag) {
    const lower = tag.toLowerCase();
    if (!VALID_CUSTOM_TAG_RE.test(lower) || hiddenHostTags.has(lower)) {
      return;
    }

    hiddenHostTags.add(lower);

    if (!hideStyleEl || !hideStyleEl.isConnected) {
      const parent = document.head || document.documentElement;
      if (!parent) {
        return;
      }
      hideStyleEl = document.createElement('style');
      parent.appendChild(hideStyleEl);
    }

    hideStyleEl.textContent += `${lower} { display: none !important; }\n`;
  }

  function scriptReferencesMaxAuth(code) {
    if (code.includes(MAX_AUTH_PATH)) {
      return true;
    }
    if (!code.includes('atob')) {
      return false;
    }

    ATOB_CALL_RE.lastIndex = 0;
    let match;
    while ((match = ATOB_CALL_RE.exec(code)) !== null) {
      try {
        const decoded = window.atob(match[2].replace(/\s+/g, ''));
        if (decoded.includes(MAX_AUTH_PATH)) {
          return true;
        }
      } catch (_) {
        // Невалидный base64 игнорируем.
      }
    }
    return false;
  }

  function inspectScript(scriptEl) {
    if (scriptEl.src) {
      return;
    }
    const code = scriptEl.textContent || '';
    if (!code || !scriptReferencesMaxAuth(code)) {
      return;
    }

    const match = HOST_NAME_RE.exec(code);
    if (!match) {
      return;
    }

    const hostTag = match[1];
    if (!VALID_CUSTOM_TAG_RE.test(hostTag)) {
      return;
    }

    knownShadowHosts.add(hostTag.toUpperCase());
    hideHostTag(hostTag);

    for (const el of document.querySelectorAll(hostTag)) {
      dismissShadowBanner(el);
    }
  }

  function isObfuscatedMaxDialog(root) {
    const dialog = root.querySelector('dialog');
    if (!dialog) {
      return false;
    }

    if (root.querySelector(MAX_LINK_SELECTOR) !== null) {
      return true;
    }

    if ((dialog.textContent || '').trim() !== '') {
      return false;
    }

    let hasDataImageStyle = false;
    for (const style of root.querySelectorAll('style')) {
      if ((style.textContent || '').includes('data:image/')) {
        hasDataImageStyle = true;
        break;
      }
    }
    if (!hasDataImageStyle) {
      return false;
    }

    let customFocusableCount = 0;
    for (const el of dialog.querySelectorAll('[tabindex="0"]')) {
      if (el.tagName.includes('-')) {
        customFocusableCount += 1;
        if (customFocusableCount >= 2) {
          return true;
        }
      }
    }

    return false;
  }

  function isShadowMaxBanner(host) {
    if (!(host instanceof Element) || !host.tagName.includes('-')) {
      return false;
    }

    if (knownShadowHosts.has(host.tagName)) {
      const root = getClosedShadowRoot(host) || host;
      return (
        root.querySelector('dialog') !== null ||
        (root !== host && root.childNodes.length > 0)
      );
    }

    // Структурный fallback не трогает виджеты сторонних расширений с атрибутами.
    if (host.attributes.length !== 0) {
      return false;
    }

    const root = getClosedShadowRoot(host) || host;
    if (root !== host && host.childNodes.length > 0) {
      return false;
    }

    return isObfuscatedMaxDialog(root);
  }

  function dismissShadowBanner(host) {
    if (dismissed.has(host) || !isShadowMaxBanner(host)) {
      return;
    }

    dismissed.add(host);
    const root = getClosedShadowRoot(host) || host;
    const dialog = root.querySelector('dialog');

    // Никогда не кликаем по [tabindex="0"]: одна из кнопок открывает /auth/max/.
    host.style.setProperty('display', 'none', 'important');

    if (dialog && typeof dialog.close === 'function' && dialog.open) {
      try {
        dialog.close();
      } catch (_) {
        // Fallback-режим без showModal() — уберём хост таймером ниже.
      }
    }

    window.setTimeout(() => {
      if (host.isConnected) {
        host.remove();
      }
    }, 0);
  }

  function isMaxAuthModal(modal) {
    return (
      modal.matches(MODAL_SELECTOR) &&
      modal.querySelector(MAX_LINK_SELECTOR) !== null
    );
  }

  function dismissModal(modal) {
    if (dismissed.has(modal) || !isMaxAuthModal(modal)) {
      return;
    }

    // Кнопка существует и до показа окна. Нажимаем, только когда Bootstrap
    // действительно показал его: иначе show() сайта может перебить закрытие.
    if (!modal.classList.contains('show') || modal.classList.contains('hide')) {
      return;
    }

    const closeButton = modal.querySelector(CLOSE_SELECTOR);
    if (!closeButton) {
      return;
    }

    dismissed.add(modal);
    closeButton.click();
  }

  function inspect(node, scanDescendants) {
    if (!(node instanceof Element)) {
      return;
    }

    if (node.tagName === 'SCRIPT') {
      inspectScript(node);
    }

    if (node.matches(MODAL_SELECTOR)) {
      dismissModal(node);
    }
    for (const modal of node.querySelectorAll(MODAL_SELECTOR)) {
      dismissModal(modal);
    }

    if (node.tagName.includes('-')) {
      dismissShadowBanner(node);
    }

    if (scanDescendants) {
      for (const script of node.querySelectorAll('script')) {
        inspectScript(script);
      }
      for (const el of node.getElementsByTagName('*')) {
        if (el.tagName.includes('-')) {
          dismissShadowBanner(el);
        }
      }
    }
  }

  const observer = new MutationObserver((records) => {
    const scanDescendants = document.readyState !== 'loading';
    for (const record of records) {
      if (record.type === 'attributes') {
        // Окно появляется скрытым, а затем получает класс .show.
        if (record.target instanceof Element && record.target.matches(MODAL_SELECTOR)) {
          dismissModal(record.target);
        }
        continue;
      }

      if (record.target instanceof Element && record.target.tagName === 'SCRIPT') {
        inspectScript(record.target);
      }

      for (const node of record.addedNodes) {
        inspect(node, scanDescendants);
      }
    }
  });

  // Скрипт запускается при document_start, поэтому document.documentElement
  // уже существует, а остальное дерево ещё строится.
  observer.observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
  });

  // Если расширение было включено/переустановлено на уже открытой вкладке.
  if (document.documentElement) {
    inspect(document.documentElement, true);
  }

  // Большие inline-скрипты (с base64-картинками) парсер дописывает чанками
  // в один Text-узел без повторного childList, поэтому перепроверяем <script>
  // на DOMContentLoaded — до того, как сработает setTimeout(mount, 0) сайта.
  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        for (const script of document.querySelectorAll('script')) {
          inspectScript(script);
        }
      },
      { once: true }
    );
  }
})();
