import {AbstractComponent} from "../framework/view/abstract-component.js";


function createNewPlugComponentTemplate() {
    return (
        `<div class="plug-component">Перетащите карточку</div>`
    );
}


export default class NewPlugComponent extends  AbstractComponent{
    get template() {
        return createNewPlugComponentTemplate(this.task);
    }
}
