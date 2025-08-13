import { Request, Response } from "express";
import { CreateTaskRequest } from "../types/types";
import { getAllTasks, createTask } from "../models/TaskStore";

export const getTasks = (req: Request, res: Response) => {
  try {
    const tasks = getAllTasks();
    res.status(200).json({
      success: true,
      data: tasks,
      message: "Tasks retrieved successfully",
    });
  } catch (error) {
    console.log("Error retrieving tasks:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving tasks",
    });
  }
};

export const postTask = (req: Request, res: Response) => {
  try {
    const { title }: CreateTaskRequest = req.body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be a non-empty string",
      });
    }

    const newTask = createTask(title.trim());

    res.status(201).json({
      success: true,
      data: newTask,
      message: "Task created successfully",
    });
  } catch (error) {
    console.log("Error creating task:", error);
    res.status(500).json({
      success: false,
      message: "Error creating task",
    });
  }
};
