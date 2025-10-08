import {createElement} from '../framework/render.js';


function createTaskTableComponentTemplate(typeTask,nameTask) {
    return (
      `
    <div class="${typeTask}">
        <h3>${nameTask}</h3>
        <ul>

        </ul>
    </div>`
    );
}


export default class NewTaskTableComponent {
    getTemplate() {
        return createTaskTableComponentTemplate(this.typeTask,this.nameTask);
    }
    constructor(typeTask,nameTask) {
        this.typeTask = typeTask;
        this.nameTask = nameTask;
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