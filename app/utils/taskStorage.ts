export type Task = {
    id: string;
    title: string;
    description: string;
    status: "pending" | "completed";
  };
  
  export const getTasks = (): Task[] => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  };
  
  export const saveTasks = (tasks: Task[]) => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };
  