import { tasks } from "../../Data/generateTask";

export default function ListView() {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2">Title</th>
          <th className="p-2">Status</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task.id} className="border-t">
            <td className="p-2">{task.title}</td>
            <td className="p-2">{task.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}