
//creating array and variables
let myTasks: Array<string>=[];
let i : number;

//function to add string to the end of the array, and show tasks and returns length of the array
function addTask(task:string){
    myTasks.push(task);

    console.log("Tasks:", + myTasks.length);
    return myTasks.length;
}
//adds tasks to the array
addTask("Eat");
addTask("Eating");
//iterates over all of the tasks in the array
function listAllTasks(){
        for(i=0; i<myTasks.length;i++){
                console.log(" " + myTasks[i]);
        }
}


//deletes items from the arrray
function deleteTask(task:string){
   let x:number = myTasks.indexOf(task);

if(x === -1){
        console.log("Invalid value");
}else{
  myTasks.splice(x,1);
}
    console.log("You have deleted: " + task);
    console.log("You have " + myTasks.length + " tasks left");
}
//deletes item "Eat"
deleteTask("Eat");
//lists all of the tasks
listAllTasks();