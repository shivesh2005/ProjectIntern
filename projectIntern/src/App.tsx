import Kanban from "./components/Kanban/Kanban";
import Filters from "./components/Filters";
import Presence from "./components/Presence";

function App() {
  return (
    <div className="p-4">
      <Presence />
      <Filters />
      <Kanban />
    </div>
  );
}

export default App;
