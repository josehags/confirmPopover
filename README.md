# confirmPopover - Componente Customizado Salesforce (LWC)

Componente Lightning Web Component (LWC) reutilizavel que exibe um popover de confirmacao com botoes de "Sim" e "Nao". Ideal para acoes que precisam de confirmacao do usuario antes de serem executadas.

## Preview

```
 ┌──────────────────────────┐
 │  Tem certeza?   [✓] [✗]  │
 └──────────────────────────┘
```

## Funcionalidades

- Popover de confirmacao com animacao suave
- 4 posicoes: `top`, `bottom`, `left`, `right`
- Cores de fundo e texto customizaveis
- Metodos publicos para controlar visibilidade (`show`, `hide`, `toggle`)
- Eventos customizados de `confirm` e `cancel` com `recordId`

## Instalacao

Copie a pasta `confirmPopover` para dentro do seu projeto Salesforce:

```
force-app/main/default/lwc/confirmPopover/
```

## Uso

### Exemplo basico

```html
<template>
  <div style="position: relative;">
    <lightning-button-icon
      icon-name="utility:delete"
      onclick={handleDelete}
    ></lightning-button-icon>

    <c-confirm-popover
      message="Deseja excluir?"
      record-id={recordId}
      onconfirm={handleConfirm}
      oncancel={handleCancel}
    ></c-confirm-popover>
  </div>
</template>
```

```javascript
handleDelete() {
  this.template.querySelector('c-confirm-popover').show();
}

handleConfirm(event) {
  const recordId = event.detail.recordId;
  // executar acao de exclusao
}

handleCancel() {
  // acao cancelada
}
```

### Exemplo com customizacao

```html
<c-confirm-popover
  message="Confirmar envio?"
  position="top"
  bg-color="#1B2A4A"
  text-color="#FFFFFF"
  record-id={recordId}
  onconfirm={handleConfirm}
  oncancel={handleCancel}
></c-confirm-popover>
```

## Propriedades (API)

| Propriedade | Tipo   | Padrao     | Descricao                          |
|-------------|--------|------------|------------------------------------|
| `message`   | String | `Tem certeza?` | Texto exibido no popover       |
| `position`  | String | `bottom`   | Posicao: `top`, `bottom`, `left`, `right` |
| `bg-color`  | String | `#ffffff`  | Cor de fundo do popover            |
| `text-color`| String | `#3e3e3c`  | Cor do texto                       |
| `record-id` | String | -          | ID do registro associado           |

## Metodos Publicos

| Metodo     | Descricao                        |
|------------|----------------------------------|
| `show()`   | Exibe o popover                  |
| `hide()`   | Esconde o popover                |
| `toggle()` | Alterna a visibilidade           |

## Eventos

| Evento    | Detail         | Descricao                         |
|-----------|----------------|-----------------------------------|
| `confirm` | `{ recordId }` | Disparado ao clicar em confirmar  |
| `cancel`  | `{ recordId }` | Disparado ao clicar em cancelar   |

## Estrutura do Componente

```
confirmPopover/
  confirmPopover.html          # Template do componente
  confirmPopover.js            # Logica e propriedades
  confirmPopover.css           # Estilos e posicionamento
  confirmPopover.js-meta.xml   # Configuracao de metadata
```

## Licenca

MIT
