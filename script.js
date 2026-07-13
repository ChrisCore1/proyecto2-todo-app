let tasks = [];

const addTask = () => {
  const titleInput = document.getElementById('titleInput');
  const descriptionInput = document.getElementById('descriptionInput');
  const textTitle = titleInput.value.trim();
  const textDescription = descriptionInput.value.trim();

  if (textTitle) {
    tasks.push({
      textTitle: textTitle,
      textDescription: textDescription,
      completed: false,
    });
    titleInput.value = '';
    descriptionInput.value = '';
    updateTasksList();
  } else {
    alert('La tarea debe tener un titulo obligatoriamente!');
  }
};

const toggleTaskComplete = (index) => {
  tasks[index].completed = !tasks[index].completed;
  updateTasksList();
};

const editTask = (index) => {
  const titleInput = document.getElementById('titleInput');
  const descriptionInput = document.getElementById('descriptionInput');
  titleInput.value = tasks[index].textTitle;
  descriptionInput.value = tasks[index].textDescription;

  tasks.splice(index, 1);
  updateTasksList();
};

const deleteTask = (index) => {
  tasks.splice(index, 1);
  updateTasksList();
};

const updateTasksList = () => {
  const tasksList = document.getElementById('tasksList');
  tasksList.innerHTML = '';

  tasks.forEach((task, index) => {
    const listItem = document.createElement('div');

    listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? 'completed' : ''}">
                    <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}/>
                    <div class="task-info">
                        <h2>${task.textTitle}</h2>
                        <p>${task.textDescription}</p>
                    </div>
                </div>
                <div class="icons">
                    <i class="bi bi-eye-fill" title="Ver detalles"></i>
                    <i class="bi bi-pencil-fill" title="Editar tarea" onClick="editTask(${index})"></i>
                    <i class="bi bi-trash3-fill" title="Eliminar tarea" onClick="deleteTask(${index})"></i>
                </div>
            </div>
        `;
    listItem.addEventListener('change', () => toggleTaskComplete(index));
    tasksList.append(listItem);
  });
};

document.getElementById('addNewTask').addEventListener('click', function (e) {
  e.preventDefault();
  addTask();
});
