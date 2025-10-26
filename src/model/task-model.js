import {tasks} from "../mock/task.js";
import {generateId} from "../framework/util.js";
import Observable from "../framework/observable.js";
import {UpdateType, UserAction} from "../constants.js";

export default class TaskModel extends Observable{
    #tasksApiService = null;
    #boardtasks=tasks;

    constructor({tasksApiService}) {
        super();
        this.#tasksApiService = tasksApiService;
    }

    get tasks(){
        return this.#boardtasks;
    }
    getTasksByStatus(status) {
        return this.#boardtasks.filter(task => task.status === status);
    }

    async addTask(title) {
        const newTask = {
            title,
            status: 'backlog',
            id: generateId(),
        };
        try {
            const createdTask = await this.#tasksApiService.addTask(newTask);
            this.#boardtasks.push(createdTask);
            this._notify(UserAction.ADD_TASK, createdTask);
            return createdTask;
        } catch (err) {
            console.error('Ошибка при добавлении задачи на сервер:', err);
            throw err;
        }
    }


    // deleteItem(){
    //     this.#boardtasks = this.#boardtasks.filter(task => task.status !== 'basket');
    //     this._notify(UpdateType.MINOR);
    // }

    deleteTask(taskId) {
        this.#boardtasks = this.#boardtasks.filter(task => task.id !== taskId);
        this._notify(UserAction.DELETE_TASK, { id: taskId });
    }

    async clearBasketTasks() {
        const basketTasks = this.#boardtasks.filter(task => task.status === 'basket');

        try {
            for (const task of basketTasks) {
                await this.#tasksApiService.deleteTask(task.id);
            }
            this.#boardtasks = this.#boardtasks.filter(task => task.status !== 'basket');
            this._notify(UserAction.DELETE_TASK, { status: 'basket' });
        } catch (err) {
            console.error('Ошибка при удалении задач из корзины на сервере:', err);
            throw err;
        }
    }

    hasBasketTasks() {
        return this.#boardtasks.some(task => task.status === 'basket');
    }

    async updateTaskStatus(taskId, newStatus,preferId) {
        const task = this.#boardtasks.find(task => task.id === taskId);
        this.#boardtasks =this.#boardtasks.filter(task => task.id !== taskId);
        if (task) {
            const previousStatus = task.status;
            const currentTaskId=this.#boardtasks.findIndex(task => task.id === preferId);
            this.#boardtasks.splice(currentTaskId, 0, task);
            task.status = newStatus;
            try {
                const updatedTask = await this.#tasksApiService.updateTask(task);
                Object.assign(task, updatedTask);
                this._notify(UserAction.UPDATE_TASK, task);
            } catch (err) {
                console.error('Ошибка при обновлении статуса задачи на сервер:', err);
                task.status = previousStatus;
                throw err;
            }
        }
    }


    async init() {
        try {
            this.#boardtasks = await this.#tasksApiService.tasks;
        } catch(err) {
            this.#boardtasks = [];
        }
        this._notify(UpdateType.INIT);
    }



}