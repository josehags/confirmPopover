import { LightningElement, api, track } from 'lwc';

export default class ConfirmPopover extends LightningElement {
  @api message = 'Tem certeza?';
  @api recordId;

  // Parâmetros de customização com valores padrão
  @api position = 'bottom'; // left, right, top, bottom
  @api bgColor = '#ffffff'; // Cor do fundo (padrão branco)
  @api textColor = '#3e3e3c'; // Cor do texto (padrão cinza escuro)

  @track isVisible = false;

  @api show() { this.isVisible = true; }
  @api hide() { this.isVisible = false; }
  @api toggle() { this.isVisible = !this.isVisible; }

  // Calcula as classes dinamicamente baseadas na posição
  get popoverClass() {
    return `confirm-popover position-${this.position}`;
  }

  // Injeta as cores escolhidas nas variáveis CSS do componente
  get popoverStyle() {
    return `
      --popover-bg: ${this.bgColor}; 
      --popover-text-color: ${this.textColor};
    `;
  }

  handleConfirm(event) {
    event.stopPropagation();
    this.isVisible = false;
    this.dispatchEvent(new CustomEvent('confirm', { detail: { recordId: this.recordId } }));
  }

  handleCancel(event) {
    event.stopPropagation();
    this.isVisible = false;
    this.dispatchEvent(new CustomEvent('cancel', { detail: { recordId: this.recordId } }));
  }
}