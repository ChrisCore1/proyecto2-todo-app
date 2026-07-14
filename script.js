let tasks = [];

document.addEventListener('DOMContentLoaded', () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks'));

  if (savedTasks) {
    savedTasks.forEach((task) => tasks.push(task));
    renderTasksList();
  }
});

const addTaskToLocalStorage = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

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
    renderTasksList();
    addTaskToLocalStorage();
  } else {
    alert('La tarea debe tener un titulo obligatoriamente!');
  }
};

const toggleTaskComplete = (index) => {
  tasks[index].completed = !tasks[index].completed;
  renderTasksList();
  addTaskToLocalStorage();
};

const editTask = (index) => {
  const titleInput = document.getElementById('titleInput');
  const descriptionInput = document.getElementById('descriptionInput');
  titleInput.value = tasks[index].textTitle;
  descriptionInput.value = tasks[index].textDescription;

  tasks.splice(index, 1);
  renderTasksList();
  addTaskToLocalStorage();
};

const deleteTask = (index) => {
  if (confirm('Estas seguro de eliminar esta tarea?')) {
    tasks.splice(index, 1);
    renderTasksList();
    addTaskToLocalStorage();
  }
};

const viewTask = (index) => {
  const modal = document.getElementById('taskModalView');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');

  modalTitle.textContent = tasks[index].textTitle;
  modalDescription.textContent = tasks[index].textDescription;
  modal.style.display = 'grid';
};

const closeModalView = document.getElementById('closeModalView');
closeModalView.addEventListener('click', () => {
  const modal = document.getElementById('taskModalView');
  modal.style.display = 'none';
});

const renderTasksList = () => {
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
                    <i class="bi bi-eye-fill" title="Ver detalles" onClick="viewTask(${index})"></i>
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
