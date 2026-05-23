const path = require("path");
const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");

const filePath = path.join(__dirname, "tasks.json");

let tasks = fileHandler.loadTasks(filePath);

taskManager.addTask(tasks, "buy party decorations");
taskManager.addTask(tasks, "invite friends");

taskManager.listTasks(tasks);

fileHandler.saveTasks(filePath, tasks);

console.log("Tasks saved successfully!");
