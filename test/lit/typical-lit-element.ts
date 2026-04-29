import { css, html, LitElement, type TemplateResult } from 'lit';

class ExampleElement extends LitElement {

	static properties = {
		label: { type: String },
		_changeCount: { state: true }
	};

	static styles = css`
		:host {
			display: block;
		}
	`;

	label = 'Change Count';

	connectedCallback(): void {
		super.connectedCallback();
	}

	disconnectedCallback(): void {
		super.disconnectedCallback();
	}

	render(): TemplateResult {
		return html`<p>${this.label}: ${this._changeCount}</p>`;
	}

	_changeCount = 0;

}

customElements.define('example-element', ExampleElement);
