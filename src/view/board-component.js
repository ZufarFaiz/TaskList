import {createElement} from "../framework/render.js";

function createBoardComponent() {
    return (
        `<div class="board"></div>`
    );
}


export default class NewBoardComponent {
    getTemplate() {
        return createBoardComponent();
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
