import NewTaskTableComponent from "../view/tastTable-component.js";
import NewLiComponent from "../view/li-component.js";
import {render} from "../framework/render.js";
import NewBoardComponent from "../view/board-component.js";
import {Status, statusLabel} from "../const.js";
import NewClearButtonComponent from "../view/clearButton-component.js";
import NewPlugComponent from "../view/plug-component.js";


export default class TaskBoardPresenter {
    #tasksBoardComponent=new NewBoardComponent();
    taskTableComponent=new NewTaskTableComponent();

    #boardContainer=null;
    #tasksModel=null;

    constructor({boardContainer,tasksModel}){
        this.#boardContainer=boardContainer;
        this.#tasksModel=tasksModel;

        this.#tasksModel.addObserver(this.#handleModelChange.bind(this));
    }
    init(){
        this.#renderBoard();

    }
    #renderTask(task,container){
        const liComponent=new NewLiComponent(task);
        render(liComponent,container);
    }
    #renderBoard(){
        render(this.#tasksBoardComponent,this.#boardContainer);
        for(let i=0;i<Status.length;i++){
            const taskTableComponent=this.#renderTaskTableComponent(Status[i],statusLabel[Status[i]],this.#tasksBoardComponent.element,this.#handleTaskDrop.bind(this));
            let filterTaskList=this.#tasksModel.tasks.filter(task => task.status === Status[i]);
            if(filterTaskList.length===0){
                this.#renderPlug(taskTableComponent.element.querySelector("ul"));
            }
            else{
                for(let j=0;j<filterTaskList.length;j++){
                    this.#renderTask(filterTaskList[j],taskTableComponent.element.querySelector("ul"));
                }
            }
            if(i===Status.length-1){
                this.#renderCleanButton(taskTableComponent.element);
            }
        }
    }

    clearBasket(){
        this.#tasksModel.deleteItem();
    }

    #renderPlug(container){
        const plugComponent=new NewPlugComponent();
        render(plugComponent,container);
    }

    #renderTaskTableComponent(Status,statusLabel,container,onTaskDrop){
        const taskTableComponent=new NewTaskTableComponent(Status,statusLabel,onTaskDrop);
        render(taskTableComponent,container);
        return taskTableComponent;
    }

    #renderCleanButton(container){
        const dis=this.#tasksModel.tasks.filter(task=>task.status==='basket').length===0;
        const cleanButton=new NewClearButtonComponent({onClick: ()=>this.clearBasket(),
        disabled:dis});
        render(cleanButton,container);
    }

    #clearBoard(){
        this.#tasksBoardComponent.element.innerHTML="";
    }

    createTask() {
        const taskTitle = document.querySelector('#add-task').value.trim();
        if (!taskTitle) {
            return;
        }

        this.#tasksModel.addTask(taskTitle);

        document.querySelector('#add-task').value = '';
    }

    #handleModelChange() {
        this.#clearBoard();
        this.#renderBoard();
    }

    #handleTaskDrop(taskId, newStatus,preferId) {
        this.#tasksModel.updateTaskStatus(taskId, newStatus,preferId);
    }
}