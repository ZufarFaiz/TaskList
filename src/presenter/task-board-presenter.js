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
    #boardTasks=[]

    constructor({boardContainer,tasksModel}){
        this.#boardContainer=boardContainer;
        this.#tasksModel=tasksModel;
    }
    init(){
        this.#boardTasks=[...this.#tasksModel.tasks];
        this.#renderBoard();
    }
    #renderTask(task,container){
        const liComponent=new NewLiComponent(task);
        render(liComponent,container);
    }
    #renderBoard(){
        render(this.#tasksBoardComponent,this.#boardContainer);
        for(let i=0;i<Status.length;i++){
            const taskTableComponent=this.#renderTaskTableComponent(Status[i],statusLabel[Status[i]],this.#tasksBoardComponent.element);
            let filterTaskList=this.#boardTasks.filter(task => task.status === Status[i]);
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
    #renderPlug(container){
        const plugComponent=new NewPlugComponent();
        render(plugComponent,container);
    }
    #renderTaskTableComponent(Status,statusLabel,container){
        const taskTableComponent=new NewTaskTableComponent(Status,statusLabel);
        render(taskTableComponent,container);
        return taskTableComponent;
    }
    #renderCleanButton(container){
        const cleanButton=new NewClearButtonComponent();
        render(cleanButton,container);
    }
}