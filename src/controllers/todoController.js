const { StatusCodes } = require('http-status-codes');

async function getAllTodos(req,resp){
    const {todoService}=this;
    const response= await todoService.getAll();
    return resp.status(StatusCodes.OK).send({response});
}

async function createTodo(req,resp){
    const {todoService}=this;
    const response=await todoService.create(req.body.todoText);
    return resp.status(StatusCodes.CREATED).send({response});
}

async function getOneTodo(req,resp){
    const {todoService}=this;
    const response=await todoService.getOne(req.params.id);
    return resp.status(StatusCodes.OK).send({response});
}

module.exports={
    getAllTodos,
    createTodo,
    getOneTodo
};