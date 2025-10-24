import {AbstractComponent} from "../framework/view/abstract-component.js";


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


export default class NewTaskTableComponent extends AbstractComponent {
    get template() {
        return createTaskTableComponentTemplate(this.typeTask,this.nameTask);
    }
    constructor(typeTask,nameTask,onTaskDrop) {
        super();
        this.typeTask = typeTask;
        this.nameTask = nameTask;
        this.#setDropHandler(onTaskDrop);
    }
    #setDropHandler(onTaskDrop) {
        const container = this.element;

        container.addEventListener('dragover', (event) => {
            event.preventDefault();
        });

        container.addEventListener('drop', (event) => {
            event.preventDefault();
            const taskId = event.dataTransfer.getData('text/plain');
            onTaskDrop(taskId, this.typeTask,localStorage.getItem("preferId"));
        });
    }
}