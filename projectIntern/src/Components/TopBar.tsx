//collaboration users
export default function Presence() {
  const users = ["Aman", "Rahul", "Priya"];

  return (
    <div className="flex gap-2 mb-4">
      {users.map((u, i) => (
        <div
          key={i}
          className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center"
        >
          {u[0]}
        </div>
      ))}
    </div>
  );
}