import { useState, useEffect } from "react";
import { type Task } from "../../types/types";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { taskApi } from "../../services/taskApi";

const Filter = ["All", "Active", "Completed"];

const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selected, setSelected] = useState("All");
  const [allData, setAllData] = useState<Task[]>([]);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const fetchedTasks = await taskApi.getAllTasks();
      setTasks(fetchedTasks);
      setAllData(fetchedTasks);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  const addNewTask = async () => {
    if (newTaskTitle.trim() === "") return;

    try {
      const newTask = await taskApi.createTask(newTaskTitle.trim());
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);

      if (selected === "All") {
        setAllData(updatedTasks);
      } else if (selected === "Active") {
        setAllData(updatedTasks.filter((task) => !task.completed));
      } else {
        setAllData(updatedTasks.filter((task) => task.completed));
      }

      setNewTaskTitle("");
      setIsAddingTask(false);
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addNewTask();
    }
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
    setAllData(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleFilter = (filterValue: string) => {
    setSelected(filterValue);
    if (filterValue === "All") {
      setAllData(tasks);
    } else if (filterValue === "Active") {
      setAllData(tasks.filter((item) => item.completed === false));
    } else {
      setAllData(tasks.filter((item) => item.completed === true));
    }
  };

  return (
    <>
      <div className="w-full max-w-md mx-auto p-4 border rounded-lg bg-white">
        <div className=" flex justify-between mb-4">
          <h2 className="text-xl font-semibold ">Tasks</h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Filter: {selected}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32">
              {Filter.map((item, idx) => (
                <DropdownMenuItem key={idx} onClick={() => handleFilter(item)}>
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2">
          {allData.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-3 border rounded hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full data-[state=checked]:bg-violet-500 data-[state=checked]:text-white font-medium`}
                />
                <span
                  className={`${
                  task.completed
                    ? "line-through text-red-600"
                    : "text-gray-900"
                  } `}
                >
                  {task.title}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 w-20 "
          onClick={() => setIsAddingTask(!isAddingTask)}
        >
          {isAddingTask ? "Cancel" : "Add Task"}
        </Button>

        {isAddingTask && (
          <div className="mt-4">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Enter task title and press Enter"
              className="w-full p-2 border rounded-md "
              autoFocus
            />
          </div>
        )}
      </div>
    </>
  );
};

export default TaskList;
