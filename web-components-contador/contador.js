
class ContadorBotao extends HTMLElement {

  constructor() {
    super();

    // Criando uma área isolada para o componente
    this.attachShadow({ mode: 'open' });

    this.contagem = 0;
  }

  connectedCallback() {

    // Define o valor inicial pelo atributo HTML
    if (!this.inicializado) {
      this.contagem = Number(
        this.getAttribute('valor-inicial') || 0
      );

      this.inicializado = true;

      this.shadowRoot.innerHTML = `
        <style>
          .contador {
            display: flex;
            align-items: center;
            gap: 15px;
            font-family: Arial, sans-serif;
          }

          button {
            padding: 10px 20px;
            font-size: 20px;
            cursor: pointer;
            border: none;
            border-radius: 8px;
            background: #222;
            color: white;
          }

          span {
            font-size: 24px;
            font-weight: bold;
          }
        </style>

        <div class="contador">
          <button id="diminuir">−</button>
          <span id="valor">${this.contagem}</span>
          <button id="aumentar">+</button>
        </div>
      `;

      // Eventos dos botões
      this.shadowRoot
        .querySelector('#aumentar')
        .addEventListener('click', () => {
          this.contagem++;
          this.atualizar();
        });

      this.shadowRoot
        .querySelector('#diminuir')
        .addEventListener('click', () => {
          this.contagem--;
          this.atualizar();
        });
    }
  }

  // Atualiza o valor exibido
  atualizar() {
    this.shadowRoot.querySelector('#valor').textContent =
      this.contagem;
  }
}

// Registrando o componente personalizado
customElements.define('contador-botao', ContadorBotao);
