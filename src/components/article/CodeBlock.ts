const RESET_MS = 1800;

const MESSAGES = { copied: '복사 완료', failed: '복사 실패', idle: '' };

type CopyStatus = keyof typeof MESSAGES;

async function copyText(text: string): Promise<CopyStatus> {
  try {
    await navigator.clipboard.writeText(text);

    return 'copied';
  } catch {
    return 'failed';
  }
}

function showStatus(button: HTMLButtonElement, status: CopyStatus): void {
  const message = document.querySelector('#copy-status');

  button.dataset['status'] = status;

  if (message) {
    message.textContent = MESSAGES[status];
  }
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
