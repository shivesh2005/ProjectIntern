import { tasks } from "../../Data/generateTask";

export default function TimelineView() {
  return (
    <div className="p-4">
      {tasks.map((task, i) => (
        <div
          key={task.id}
          className="bg-blue-400 text-white p-2 m-2 inline-block"
        >
          {task.title}
        </div>
      ))}
    </div>
  );
}