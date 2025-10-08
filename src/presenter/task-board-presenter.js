import NewTaskTableComponent from "../view/tastTable-component.js";
import NewLiComponent from "../view/li-component.js";
import {render} from "../framework/render.js";
import NewBoardComponent from "../view/board-component.js";
import {Status, statusLabel} from "../const.js";
import NewClearButtonComponent from "../view/clearButton-component.js";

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
        this.#boardTasks=[...this.#tasksModel.getTasks()];
        render(this.#tasksBoardComponent,this.#boardContainer);
        for(let i=0;i<Status.length;i++){
            const taskTableComponent=new NewTaskTableComponent(Status[i],statusLabel[Status[i]]);
            render(taskTableComponent,this.#tasksBoardComponent.getElement());
            let filterTaskList=this.#boardTasks.filter(task => task.status === Status[i]);
            for(let j=0;j<filterTaskList.length;j++){
                const LiComponent=new NewLiComponent(filterTaskList[j]);
                render(LiComponent,taskTableComponent.getElement().querySelector("ul"));
            }
            if(i===Status.length-1){
                render(new NewClearButtonComponent(),taskTableComponent.getElement());
            }
        }
    }
}