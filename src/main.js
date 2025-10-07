import HeaderComponent from './view/header-component.js';
import {render, RenderPosition} from './framework/render.js';
import NewTaskComponent from "./view/new_task-component.js";
import NewBoardComponent from "./view/board-component.js";
import NewTaskTableComponent from "./view/tastTable-component.js";
import NewLiComponent from "./view/li-component.js";






const bodyContainer= document.querySelector('.body');
const mainContainer=document.querySelector('.main-container');


render(new HeaderComponent(), bodyContainer, RenderPosition.AFTERBEGIN);
render(new NewTaskComponent(), mainContainer, RenderPosition.AFTERBEGIN);
render(new NewBoardComponent(), mainContainer, RenderPosition.BEFOREEND);

const taskTable=document.querySelector('.board');
let i=4
while(i!=0){
    render(new NewTaskTableComponent(),taskTable,RenderPosition.AFTERBEGIN);
    const backLog=taskTable.children[0].children[taskTable.children[0].children.length-1];
    let j=3
    while(j!=0){
        render(new NewLiComponent(), backLog,);
        j--;
    }
    i--;
}

