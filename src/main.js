import HeaderComponent from './view/header-component.js';
import {render, RenderPosition} from './framework/render.js';
import NewTaskComponent from "./view/new_task-component.js";
import TaskBoardPresenter from "./presenter/task-board-presenter.js";
import TaskModel from "./model/task-model.js";
import TasksApiService from "./task-api-service.js";


const END_POINT = 'https://68fe24467c700772bb12ec67.mockapi.io';

const tasksModel = new TaskModel({
    tasksApiService: new TasksApiService(END_POINT)
});

const bodyContainer= document.querySelector('.body');
const mainContainer=document.querySelector('.main-container');

const taskBoardPresenter=new TaskBoardPresenter({boardContainer:mainContainer,tasksModel});

render(new HeaderComponent(), bodyContainer, RenderPosition.AFTERBEGIN);

const newTaskComponent = new NewTaskComponent({
    onClick: handleNewTaskButtonClick
});

render(newTaskComponent, mainContainer, RenderPosition.AFTERBEGIN);

function handleNewTaskButtonClick() {
    taskBoardPresenter.createTask();
}

await taskBoardPresenter.init();

