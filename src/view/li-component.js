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
    }
}
