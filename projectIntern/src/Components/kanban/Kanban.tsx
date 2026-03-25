import TaskCard from "../TaskCard";
import { useStore } from "../../store/useStore";
import type { DragEvent } from "react";

const columns = ["todo", "inprogress", "review", "done"];
const { tasks, moveTask, filterStatus, filterPriority } = useStore();

const filteredTasks = tasks.filter((t) => {
  return (
    (filterStatus === "all" || t.status === filterStatus) &&
    (filterPriority === "all" || t.priority === filterPriority)
  );
});
export default function Kanban() {
  const { tasks, moveTask } = useStore();

  const handleDrop = (e: DragEvent<HTMLDivElement>, status: string) => {
    const id = e.dataTransfer.getData("taskId");
    moveTask(id, status);
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map((col) => (
        <div
          key={col}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDrop(e, col)}
          className="bg-gray-100 p-3 rounded min-h-[200px]"
        >
          <h2 className="font-bold mb-2 capitalize">{col}</h2>

          {tasks
            .filter((t) => t.status === col)
            .map((task: unknown) => (
              <TaskCard key={tasks.id} task={task} />
            ))}
        </div>
      ))}
    </div>
  );
}