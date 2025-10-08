import {createElement} from '../framework/render.js';


function createNewClearButtonComponentTemplate() {
    return (
        `<button class="clear-btn">x Очистить</button>`
    );
}


export default class NewClearButtonComponent {
    getTemplate() {
        return createNewClearButtonComponentTemplate();
    }


    getElement() {
        if (!this.element) {
            this.element = createElement(this.getTemplate());
        }


        return this.element;
    }


    removeElement() {
        this.element = null;
    }
}