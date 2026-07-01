'use strict';

//@ts-check

class DDFormFiles {
   /**
    * @param {object} [options]
    * @param {HTMLInputElement | string} [options.input]
    * @param {string} [options.fieldSelector]
    * @param {string} [options.dropClass]
    * @param {Function} [options.action]
    */
   constructor(options = {}) {
      const { input = '[data-drop-input]', fieldSelector = null, dropClass = 'drop', action = null } = options;

      this.input = this.#resolveInput(input);
      if (!this.input) return;
      this.field = fieldSelector ? this.input.closest(fieldSelector) : this.input.parentElement;
      this.dropClass = dropClass;
      this.action = action;
      this.#events();
   }

   #events() {
      if (!this.input || !this.field) return;

      this.input.addEventListener('change', this.changeHandler.bind(this));
      this.field.addEventListener('dragenter', this.hoverHandler.bind(this));
      this.field.addEventListener('dragover', this.hoverHandler.bind(this));
      this.field.addEventListener('dragleave', this.unhoverHandler.bind(this));
      this.field.addEventListener('drop', this.dropHandler.bind(this));
   }

   /**
    * @param {HTMLInputElement | string} input
    * @returns {HTMLInputElement | null}
    */
   #resolveInput(input) {
      const isInputElement = input instanceof HTMLInputElement;
      const isInputSelector = typeof input === 'string';
      const isFileInput = isInputElement && input.type === 'file';

      if (isInputElement) {
         if (!isFileInput) {
            this.#logIsInputError(input);
         }

         this.#hideInput(input);
         return input;
      }

      if (isInputSelector) {
         const resolved = document.querySelector(input);
         const isResolvedInputElement = resolved instanceof HTMLInputElement;
         const isResolvedFileInput = isResolvedInputElement && resolved.type === 'file';

         if (isResolvedFileInput) {
            this.#hideInput(resolved);
            return resolved;
         } else {
            this.#logIsInputError(resolved);
         }
      }

      if (!isInputElement && !isInputSelector) {
         this.#logIsInputError(input);
      }

      return null;
   }

   /**
    * @param {HTMLInputElement} input
    */
   #hideInput(input) {
      input.style.cssText =
         'position: absolute !important;opacity: 0 !important;overflow: hidden !important;clip: rect(0, 0, 0, 0) !important;clip: rect(0 0 0 0) !important;z-index: -1 !important;';
   }

   /**
    * @param {Event} e
    */
   changeHandler(e) {
      e.stopPropagation();

      if (this.action) {
         this.action(this);
      }
   }

   /**
    * @param {Event} e
    */
   hoverHandler(e) {
      e.stopPropagation();
      e.preventDefault();

      if (this.field && this.dropClass) {
         this.field.classList.add(this.dropClass);
      }
   }

   /**
    * @param {Event} e
    */
   unhoverHandler(e) {
      e.stopPropagation();
      e.preventDefault();

      if (this.field && this.dropClass) {
         this.field.classList.remove(this.dropClass);
      }
   }

   /**
    * @param {Event} e
    */
   dropHandler(e) {
      e.stopPropagation();
      e.preventDefault();

      /** @type {DragEventInit} e */
      const { dataTransfer } = e;
      const files = dataTransfer && dataTransfer.files;

      if (files && this.input) {
         this.input.files = files;
         this.input.dispatchEvent(new Event('change', { bubbles: true }));
      }

      this.unhoverHandler(e);
   }

   /**
    * @param {HTMLInputElement | unknown} input
    */
   #logIsInputError(input = this.input) {
      const isFormElement = input && input instanceof HTMLInputElement;

      if (!input) {
         console.error('DDFormFiles: Поле загрузки файлов не найдено! Поле: ', input);
         return;
      }

      if (!isFormElement) {
         console.error('DDFormFiles: Элемент не является полем загрузки файлов! Элемент: ', input);
      } else if (input.type !== 'file') {
         console.error('DDFormFiles: Поле загрузки файлов должно иметь атрибут type со значением file! Элемент: ', input);
      }
   }
}

module.exports = DDFormFiles;
