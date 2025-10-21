import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewClearButtonComponentTemplate(disabled) {
    const disabledAttr = disabled ? 'disabled' : '';
    return (
        `<form>
    <button class="clear-btn" ${disabledAttr} type="submit">x Очистить</button>
</form>
`
    );
}

export default class NewClearButtonComponent extends AbstractComponent {
    #handleClick=-null;
    #disabled=false;
    constructor({onClick,disabled}) {
        super();
        this.#handleClick=onClick;
        this.#disabled=disabled;
        this.element.addEventListener('submit',this.#clickHandler);

    }

    #clickHandler=(evt)=>{
        evt.preventDefault();
        this.#handleClick();
    }

    get template() {
        return createNewClearButtonComponentTemplate(this.#disabled);
    }
}