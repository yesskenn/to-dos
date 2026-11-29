
 
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

export const saveTasks = () => {
        localStorage.setItem("tasks", JSON.stringify(tasks));

};
saveTasks();

