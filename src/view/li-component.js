import {createElement} from '../framework/render.js';


function createNewLiComponentTemplate(task) {
    return (
        `<li>${task.title}</li>`
    );
}


export default class NewLiComponent {
    getTemplate() {
        return createNewLiComponentTemplate(this.task);
    }

    constructor(task) {
        this.task = task;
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
