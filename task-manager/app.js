const path = require("path");
const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");

const filePath = path.join(__dirname, "tasks.json");

let tasks = fileHandler.loadTasks(filePath);

// taskManager.addTask(tasks, "Wrap gifts");
// taskManager.addTask(tasks, "pick up party hats") 

taskManager.listTasks(tasks);

fileHandler.saveTasks(filePath, tasks);

// node app.js