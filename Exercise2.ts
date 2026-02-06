interface tasksInterface{
    //implementing interface with array and 3 functions

    myTasks:string[];
    addTask(task:string):number;
    listAllTasks():void;
    deleteTask(task:string):number;


}
//class tasks that implements interface taskInterface
class Tasks implements tasksInterface{
    constructor(){}
    //creating array
    myTasks: string[]=[];
    //implementing function from interface

    //adds string to the end of the array and returns length
    addTask(task: string): number {
        this.myTasks.push(task);
        console.log(task + " inserted into array");
        
        return this.myTasks.length;
    }
   // shows the tasks, and not returns anything
    listAllTasks(): void {
        let i : number;
        for(i=0; i<this.myTasks.length;i++){
                console.log(" " + this.myTasks[i]);
        }
    }
    //deletes taks, if its in the array and returns length
    deleteTask(task: string): number {
        
        let number:number = this.myTasks.indexOf(task);

if(number === -1){
        console.log("Invalid value");
}else{
  this.myTasks.splice(number,1);
}
        console.log("You have deleted: " + task);
        
        return this.myTasks.length;
    }
}
//creating new tasks, and using few functions 
   let myTodo = new Tasks();
   myTodo.addTask("Cat");
   myTodo.addTask("www");
   myTodo.addTask("Dog");
   myTodo.listAllTasks();
   myTodo.deleteTask("Cat");
    myTodo.listAllTasks();