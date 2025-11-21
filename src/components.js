import { LitElement, html, css } from 'lit';

customElements.define("list-link", class extends LitElement {
  static properties = {
  };
  static styles = css`
    :host {
      background: white;
      color: blue;

    }
    ::slotted() {
      a {
        color: red;
      }
    }
  `;

  constructor() {
    super();
  }

  render() {
    return html`
      <li>
        <slot name="link"> </slot>
      </li>
    `;    
  }
});
