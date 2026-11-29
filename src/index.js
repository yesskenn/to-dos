import "./styles.css";
import { tasksGrid, taskForm, taskModal, projectModal, closeProjectBtn, closeTaskBtn, createNewTaskBtn, newProjectBtn, newProjectForm, foldersDropDown, folderNameInput, renderTaskObj, sideCompleted, sideAllTasks } from "./DOM.js";
import { projectFolders, createFolder, addNewFolder } from "./project-tab-logic.js"
import { saveTasks } from "./localStorage.js"
export const tasksArray = [];
function createTask(title, notes, dueDate, priority, project, id, isCompleted){
  return {
    title: title,
    notes: notes,
    dueDate: dueDate, 
    priority: priority,
    project: project,
    id: id,
    isCompleted: isCompleted

  }

}
   

function updateTaskId(){
    let number = 0;
    tasksArray.forEach((task) => {
        task.id = number;
        number++;
       
    });
}
const defaultTask = createTask("Create a cool task", "first task alert", "2026-11-11", "mid", "default", 0, false)

console.log(defaultTask);

tasksArray.push(defaultTask);
renderTask(defaultTask);
console.log(tasksArray);





createNewTaskBtn.addEventListener("click", () => {
    taskModal.style.display = "block";
    closeTaskBtn.style.display = "block";
    taskForm.style.display = "block";
    taskForm.reset();

})


taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
    const newUserTask = createTask(
        document.getElementById('taskTitle').value,
        document.getElementById('taskNotes').value,
        document.getElementById('taskDueDate').value,
        document.getElementById('priorities').value,
        document.getElementById('project-folders-drop').value,
        null,
        false
        
    )
tasksArray.push(newUserTask);
renderTask(newUserTask);
saveTasks()
updateTaskId();
taskModal.style.display = "none";

});





 export function renderTask(){
    tasksGrid.innerHTML = "";
    tasksArray.forEach(task => {

        renderTaskObj(task);
    })
};

//adding a new project folder

newProjectBtn.addEventListener("click", () => {
    projectModal.style.display = "block";
    closeProjectBtn.style.display = "flex";
    newProjectForm.style.display = "block";
    newProjectForm.reset();

})

closeTaskBtn.addEventListener("click", () => {
      taskModal.style.display = "none";

});

closeProjectBtn.addEventListener("click", () => {
    projectModal.style.display = "none";
});




newProjectForm.addEventListener("submit", (e) => {
  e.preventDefault();
    const newUserFolder = createFolder(
      folderNameInput.value
    );
    projectFolders.push(newUserFolder);

    addNewFolder();

    let newOption = document.createElement('option');
     // create an option for the dropdown
    newOption.value = newUserFolder.folderName;
    newOption.textContent = newUserFolder.folderName;
    foldersDropDown.appendChild(newOption);

    console.log(projectFolders);
    projectModal.style.display = "none";

    });







 function displayTasks(taskList){
    tasksGrid.replaceChildren();
    taskList.forEach(task => renderTaskObj(task));
}

 const completedTasks = tasksArray.filter(
    task => task.isCompleted === true
);

sideCompleted.addEventListener("click", () => {
   const completedTasks = tasksArray.filter(
        task => task.isCompleted === true
    );
    displayTasks(completedTasks);
    saveTasks();

  });
sideAllTasks.addEventListener("click", () => displayTasks(tasksArray));

