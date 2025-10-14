import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewClearButtonComponentTemplate() {
    return (
        `<button class="clear-btn">x Очистить</button>`
    );
}

export default class NewClearButtonComponent extends AbstractComponent {
    get template() {
        return createNewClearButtonComponentTemplate();
    }
}