import { create } from "zustand";

export const useStore = create((set) => ({
  tasks: [
    { id: "1", title: "Task 1", status: "todo", priority: "low" },
    { id: "2", title: "Task 2", status: "inprogress", priority: "high" },
    { id: "3", title: "Task 3", status: "review", priority: "medium" },
    { id: "4", title: "Task 4", status: "done", priority: "low" },
  ],

  filterStatus: "all",
  filterPriority: "all",

  setStatusFilter: (value: any) => set({ filterStatus: value }),
  setPriorityFilter: (value: any) => set({ filterPriority: value }),

  moveTask: (id: any, newStatus: any) =>
    set((state: { tasks: any[]; }) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, status: newStatus } : t
      ),
    })),
}));