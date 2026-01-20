const {getAllTodos, createTodo, getOneTodo} = require("../../../../controllers/todoController");

async function todoRouter(fastify,options){
    fastify.get('/',getAllTodos);
    fastify.get('/:id',getOneTodo);
    fastify.post('/',createTodo);
}

module.exports=todoRouter;