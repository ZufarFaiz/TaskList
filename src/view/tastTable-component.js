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
    constructor(typeTask,nameTask) {
        super();
        this.typeTask = typeTask;
        this.nameTask = nameTask;
    }
}