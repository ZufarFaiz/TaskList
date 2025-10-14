import {AbstractComponent} from "../framework/view/abstract-component.js";

function createBoardComponent() {
    return (
        `<div class="board"></div>`
    );
}


export default class NewBoardComponent extends AbstractComponent {
    get template() {
        return createBoardComponent();
    }
}
