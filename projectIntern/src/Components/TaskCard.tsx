
export default function TaskCard({ task }: { task: any }) {
  const setDragTask = (e: { dataTransfer: { setData: (arg0: string, arg1: any) => void; }; }) => {
    e.dataTransfer.setData("taskId", task.id);
  };

  return (
    <div
      draggable
      onDragStart={setDragTask}
      className="bg-white p-3 mb-2 rounded shadow cursor-move"
    >
      {task.title}
    </div>
  );
}