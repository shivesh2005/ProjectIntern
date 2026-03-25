import { useTaskStore } from "../store/useTaskStore";
import { useEffect } from "react";

export default function Filters() {
  const {
    filterStatus,
    filterPriority,
    setStatusFilter,
    setPriorityFilter,
  } = useTaskStore();

  // URL → state
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setStatusFilter(params.get("status") || "all");
    setPriorityFilter(params.get("priority") || "all");
  }, []);

  // state → URL
  useEffect(() => {
    const params = new URLSearchParams();
    params.set("status", filterStatus);
    params.set("priority", filterPriority);

    window.history.replaceState({}, "", "?" + params.toString());
  }, [filterStatus, filterPriority]);

  return (
    <div className="flex gap-4 mb-4">
      <select value={filterStatus} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="all">All Status</option>
        <option value="todo">Todo</option>
        <option value="inprogress">In Progress</option>
        <option value="review">Review</option>
        <option value="done">Done</option>
      </select>

      <select value={filterPriority} onChange={(e) => setPriorityFilter(e.target.value)}>
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
}