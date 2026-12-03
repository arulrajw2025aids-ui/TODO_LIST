const mongoose=require ('mongoose')
const todolistschema = new mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    priority:{type:String,required:true},
    status:{type:String,required:true},
    dueDate:{type:String,required:true}
});
const Todolist = mongoose.model('Todolist',todolistschema);
module.exports=Todolist