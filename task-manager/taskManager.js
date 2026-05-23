function addTask(tasks, task) {
  tasks.push(task);
}

function listTasks(tasks) {
  console.log("Task List:");
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
}

module.exports = {
  addTask,
  listTasks
};
