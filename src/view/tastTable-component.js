import {createElement} from '../framework/render.js';


function createTaskTableComponentTemplate() {
    return (
      `
    <div class="backlog">
        <h3>Бэклог</h3>
        <ul>

        </ul>
    </div>`
    );
}


export default class NewTaskTableComponent {
    getTemplate() {
        return createTaskTableComponentTemplate();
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