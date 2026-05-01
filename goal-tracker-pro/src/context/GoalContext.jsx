import { createContext, useContext, useEffect, useState } from "react";

const GoalContext = createContext();

export function GoalProvider({ children }) {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("goals");
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState(0);

  // 💾 sync localStorage
  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  // =====================
  // ➕ ADD GOAL (FIXED)
  // =====================
  const addGoal = (goal) => {
    const newGoal = {
      id: Date.now(),
      title: goal.title,
      category: goal.category,
      type: goal.type,
      target: Number(goal.target),
      progress: 0,
      status: "active",
      logs: [], // مهم: همیشه array
      createdAt: new Date(),
    };

    setGoals((prev) => [...prev, newGoal]);
  };

  // =====================
  // ➕ ADD PROGRESS
  // =====================
  const addProgress = (id) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          const updatedLogs = [...g.logs, new Date().toISOString()];

          const newProgress = g.progress + 1;

          const updated = {
            ...g,
            progress: newProgress,
            logs: updatedLogs,
            status:
              newProgress >= g.target ? "completed" : g.status,
          };

          setXp((p) => p + 20);

          return updated;
        }
        return g;
      })
    );
  };

  // =====================
  // ❌ DELETE
  // =====================
  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  // =====================
  // ✏️ EDIT (simple update)
  // =====================
  const updateGoal = (id, data) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, ...data } : g
      )
    );
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        xp,
        addGoal,
        addProgress,
        deleteGoal,
        updateGoal,
        setGoals,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
}

export const useGoals = () => useContext(GoalContext);