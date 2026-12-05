type TaskStatus = "Todo" | "In Progress" | "Completed";
type TaskPriority = "Low" | "Medium" | "High";


interface Task{
    id:string;
    title:string;
    description?:string;
    status:TaskStatus;
    priority:TaskPriority;
    createdAt: Date;

}

type TaskResponse = {
    success : boolean;
    message: string;
    data: Task[]
}