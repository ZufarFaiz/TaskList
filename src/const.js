export const Status=["backlog","proccecing","done","basket"];

export const statusLabel={
    [Status[0]]:"Бэклог",
    [Status[1]]:"В процессе",
    [Status[2]]:"Готово",
    [Status[3]]:"Корзина"
}

const UserAction={
    UPDATE_TASK:'UPDATE_TASK',
    ADD_TASK:'ADD_TASK',
    DELETE_TASK:'DELETE_TASK',
};
