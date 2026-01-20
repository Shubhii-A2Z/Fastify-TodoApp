const fastifyPlugin=require('fastify-plugin');

class ToDoService{
    constructor(todoRepository){
        this.todoRepository=todoRepository;
    }

    async create(todoText){
        return this.todoRepository.create(todoText); 
    }

    async getAll(){
        return this.todoRepository.getAll();
    }

    async getOne(id){
        return this.todoRepository.getOne(id);
    }

    async deleteAll(){
        return this.todoRepository.deleteAll();
    }

    async deleteOne(id){
        return this.todoRepository.deleteOne(id);
    }
}

async function todoService(fastify,options) {
    const {todoRepository}=fastify;
    const service=new ToDoService(todoRepository);
    fastify.decorate('todoService',service);
}

module.exports=fastifyPlugin(todoService);