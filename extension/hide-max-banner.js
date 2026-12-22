(() => {
  'use strict';

  /*
   * Пегас (Moodle) сам создаёт модальное окно MAX и добавляет класс .show.
   * CSS уже скрывает его, а этот скрипт штатно нажимает кнопку закрытия,
   * чтобы Moodle убрал .modal-open с <body> и вернул прокрутку страницы.
   * Обычный клик (а не удаление узлов из DOM) оставляет все внутренние
   * обработчики Moodle/Bootstrap согласованными.
   *
   * На Деканате окно устроено иначе (#modal без data-region и без
   * блокировки прокрутки), поэтому там его достаточно скрыть одним CSS.
   */
  const MODAL_SELECTOR = '.modal[data-region="modal-container"]';
  const MAX_LINK_SELECTOR = 'a[href*="/auth/max/"]';
  const CLOSE_SELECTOR = '[data-action="hide"]';

  // Закрытые (и уже обработанные) окна, чтобы не нажимать кнопку повторно.
  const dismissed = new WeakSet();

  function isMaxAuthModal(modal) {
    return (
      modal.matches(MODAL_SELECTOR) &&
      modal.querySelector(MAX_LINK_SELECTOR) !== null
    );
  }

  function dismiss(modal) {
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

  function inspect(node) {
    if (!(node instanceof Element)) {
      return;
    }
    if (node.matches(MODAL_SELECTOR)) {
      dismiss(node);
    }
    for (const modal of node.querySelectorAll(MODAL_SELECTOR)) {
      dismiss(modal);
    }
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') {
        // Окно появляется скрытым, а затем получает класс .show.
        if (record.target instanceof Element && record.target.matches(MODAL_SELECTOR)) {
          dismiss(record.target);
        }
        continue;
      }

      for (const node of record.addedNodes) {
        inspect(node);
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
    inspect(document.documentElement);
  }
})();
