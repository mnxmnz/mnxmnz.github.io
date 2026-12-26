const query = new URLSearchParams(location.search);
const category = query.get('category') ?? '';

class BookFilter extends HTMLElement {
  connectedCallback() {
    const books = this.parentElement;
    const current = books?.querySelector(
      `:scope nav [href$="=${CSS.escape(category)}"]`,
    );

    if (!books || !current) {
      return;
    }

    const unused = books.querySelectorAll(
      `:scope .eyebrow, :scope [data-category]:not([data-category="${CSS.escape(category)}"])`,
    );

    for (const element of unused) {
      element.remove();
    }

    books
      .querySelector(':scope nav [aria-current="page"]')
      ?.setAttribute('aria-current', 'false');
    current.setAttribute('aria-current', 'page');
  }
}

customElements.define('book-filter', BookFilter);
