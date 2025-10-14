import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewTaskComponentTemplate() {
    return (
        `<div class="new-task">
    <h2>Новая задача</h2>
    <input type="text" placeholder="Название задачи...">
    <button class="add-btn">+ Добавить</button>
</div>`
    );
}


export default class NewTaskComponent extends AbstractComponent {
    get template() {
        return createNewTaskComponentTemplate();
    }
}
