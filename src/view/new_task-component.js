import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewTaskComponentTemplate() {
    return (
        `<div class="new-task">
    <h2>Новая задача</h2>
    <form class="new-task-form">
    <input type="text" id="add-task" placeholder="Название задачи...">
    <button class="add-btn" type="submit">+ Добавить</button>
</form>
    
</div>`
    );
}


export default class NewTaskComponent extends AbstractComponent {
    #handleClick=-null;
    constructor({onClick}) {
        super();
        this.#handleClick=onClick;
        this.element.addEventListener('submit',this.#clickHandler);
    }
    get template() {
        return createNewTaskComponentTemplate();
    }
    #clickHandler=(evt)=>{
        evt.preventDefault();
        this.#handleClick();
    }
}
