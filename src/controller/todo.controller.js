const readFIle = require("../utils/readFile");
const writeFile = require("../utils/writeFile");

module.exports = {
  CREATE_FORM(req, res) {
    res.render("createTodos", { title: "Create Todo" });
  },

  async CREATE_TODO(req, res) {
    let todos = await readFIle("todos");
    let { title, dueDate } = req.body;
    let newTodo = {
      id: todos.length ? todos.at(-1).id + 1 : 1,
      title,
      dueDate
    };
    todos.push(newTodo);
    await writeFile("todos", todos);
    res.redirect("/api/todos");
  },

  async GET_TODOS(req, res) {
    let todos = await readFIle("todos");
    res.render("getTodos", { todos, title: "Todos List" });
  }
};