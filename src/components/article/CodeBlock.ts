const RESET_MS = 1800;

const LABELS = {
  copied: '복사 완료',
  failed: '복사 실패',
  idle: '코드 복사',
};

type CopyStatus = keyof typeof LABELS;

async function copyText(text: string): Promise<CopyStatus> {
  try {
    await navigator.clipboard.writeText(text);

    return 'copied';
  } catch {
    return 'failed';
  }
}

function showStatus(button: HTMLButtonElement, status: CopyStatus): void {
  button.dataset['status'] = status;
  button.ariaLabel = LABELS[status];
}

class CodeBlock extends HTMLElement {
  #resetTimer: ReturnType<typeof setTimeout> | undefined;

  public connectedCallback(): void {
    const template = document.querySelector<HTMLTemplateElement>(
      'template#copy-button',
    );
    const button = template?.content.querySelector('button')?.cloneNode(true);

    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    button.addEventListener('click', () => {
      void this.#copy(button);
    });
    this.append(button);
  }

  async #copy(button: HTMLButtonElement): Promise<void> {
    showStatus(
      button,
      await copyText(this.querySelector('code')?.textContent ?? ''),
    );

    clearTimeout(this.#resetTimer);
    this.#resetTimer = setTimeout(() => {
      showStatus(button, 'idle');
    }, RESET_MS);
  }
}

customElements.define('code-block', CodeBlock);
