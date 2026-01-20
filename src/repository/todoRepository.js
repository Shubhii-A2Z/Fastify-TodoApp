const fastifyPlugin=require('fastify-plugin');

class ToDoRepository{
    constructor(db){
        this.db=db;
    }

    async create(todoText){
        const todoList=this.db.todos;
        this.db.todos.push({
            text: todoText,
            id: todoList.length
        });
        return this.db.todos;
    }

    async getAll(){
        return this.db.todos;
    }

    async getOne(id){
        return this.db.todos.find(todo=>todo.id==id);
    }

    async deleteAll(){

    }

    async deleteOne(id){

    }
}

async function todoRepository(fastify,options) {
    const {db}=fastify;
    const repo=new ToDoRepository(db);
    fastify.decorate('todoRepository',repo);
}

module.exports=fastifyPlugin(todoRepository);