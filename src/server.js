require("dotenv").config()
const express = require("express")
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const toDoRouter = require("./router/todo.routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layouts/main");

app.use("/api/todos", toDoRouter);

let PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));