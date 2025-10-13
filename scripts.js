// Initial existing task array
const initialTasks = [
  {
    id: 1,
    title: "Launch Epic Career",
    description: "Create a killer Resume",
    status: "todo",
  },
  {
    id: 2,
    title: "Master JavaScript",
    description: "Get comfortable with the fundamentals",
    status: "doing",
  },
  {
    id: 3,
    title: "Contribute to Open Source Projects",
    description:
      "Gain practical experience and collaborate with others in the software development community",
    status: "done",
  },
];

// Function to get the next unique ID
function getNextId(taskArray) {
    if (taskArray.length === 0) return 1;
    return taskArray[taskArray.length - 1].id + 1;
};

// Function to add new tasks
function addNewTasks(maxTasksToAdd = 3) {
  for (let i = 0; i < maxTasksToAdd; i++) {
      if (initialTasks.length >= 6) { 
        alert("There are enough tasks on your board, please check them in the console.");
        break;
      }

      let title = prompt(`Enter title for Task ${i + 1}:`);
      if (!title) break;
      
      let description = prompt(`Enter description for Task ${i + 1}:`);
      
      let status = prompt(`Enter status for Task ${i + 1} (e.g., "done", "doing", "todo"):`);
      while (
        status !== "todo" &&
        status !== "doing" &&
        status !== "done"
      ) {
        alert("Invalid status. Please enter 'todo', 'doing', or 'done'.");
        status = prompt(
          `Enter task ${i + 1} status (todo, doing, done):`
        ).toLowerCase();
      }
      let id = getNextId(initialTasks);

      initialTasks.push({ id, title, description, status });

  }
};

// Function to log all tasks
function showAllTasks(taskArray) {
    console.log("All Tasks: ")
    console.log(initialTasks);
};

// Function to filter and log completed tasks
function showCompletedTasks(taskArray) {
    console.log("Completed Tasks: " )
    const completed = taskArray.filter(initialTasks => initialTasks.status.toLowerCase() === "done");
    console.log(completed)
    if (completed.length === 0) console.log("No completed tasks found.");
};

// Calling the functions to Run the program
addNewTasks();      // Allow user to add up to 3 new tasks
showAllTasks(initialTasks);    // Log all tasks
showCompletedTasks(initialTasks); // Log only completed tasks

