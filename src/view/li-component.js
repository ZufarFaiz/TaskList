import {createElement} from '../framework/render.js';


function createNewLiComponentTemplate() {
    return (
        `<li>Первая задача</li>`
    );
}


export default class NewLiComponent {
    getTemplate() {
        return createNewLiComponentTemplate();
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
