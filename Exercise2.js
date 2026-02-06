//class tasks that implements interface taskInterface
var Tasks = /** @class */ (function () {
    function Tasks() {
        //creating array
        this.myTasks = [];
    }
    //implementing function from interface
    //adds string to the end of the array and returns length
    Tasks.prototype.addTask = function (task) {
        this.myTasks.push(task);
        console.log(task + " inserted into array");
        return this.myTasks.length;
    };
    // shows the tasks, and not returns anything
    Tasks.prototype.listAllTasks = function () {
        var i;
        for (i = 0; i < this.myTasks.length; i++) {
            console.log(" " + this.myTasks[i]);
        }
    };
    //deletes taks, if its in the array and returns length
    Tasks.prototype.deleteTask = function (task) {
        var number = this.myTasks.indexOf(task);
        if (number === -1) {
            console.log("Invalid value");
        }
        else {
            this.myTasks.splice(number, 1);
        }
        console.log("You have deleted: " + task);
        return this.myTasks.length;
    };
    return Tasks;
}());
//creating new tasks, and using few functions 
var myTodo = new Tasks();
myTodo.addTask("Cat");
myTodo.addTask("www");
myTodo.addTask("Dog");
myTodo.listAllTasks();
myTodo.deleteTask("Cat");
myTodo.listAllTasks();
