const ONE_YEAR = 10_000;

const formatter = new Intl.DateTimeFormat('sv');

class ElapsedYears extends HTMLElement {
  connectedCallback() {
    const label = this.previousElementSibling;
    const notice = this.closest('p');

    if (!label || !notice) {
      return;
    }

    const today = formatter.format();
    const { date = today } = this.dataset;

    const elapsed =
      Number(today.replaceAll('-', '')) - Number(date.replaceAll('-', ''));
    const years = Math.floor(elapsed / ONE_YEAR);

    label.textContent = String(years);
    notice.hidden = years < 1;
  }
}

customElements.define('elapsed-years', ElapsedYears);
