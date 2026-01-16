const { Router } = require("express");
const todoController = require("../controller/todo.controller");

let toDoRouter = Router();

toDoRouter.get("/create", todoController.CREATE_FORM);

toDoRouter.post("/create", todoController.CREATE_TODO);

toDoRouter.get("/", todoController.GET_TODOS);

module.exports = toDoRouter;
