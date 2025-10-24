import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewLiComponentTemplate(task) {
    return (
        `<li>${task.title}</li>`
    );
}


export default class NewLiComponent extends  AbstractComponent{
    get template() {
        return createNewLiComponentTemplate(this.task);
    }

    constructor(task) {
        super();
        this.task = task;
        this.#afterCreateElement();
    }
    #afterCreateElement() {
        this.#makeTaskDraggable();
    }

    #makeTaskDraggable() {
        this.element.setAttribute('draggable', true);

        this.element.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', this.task.id);
        });

        this.element.addEventListener('drop', (event) => {
            localStorage.setItem('preferId', this.task.id);
        });
    }
}
