import { useState } from "react";
import Layout from "../components/Layout";
import { useGoals } from "../context/GoalContext";
import GoalCard from "../components/GoalCard";

import {
  Box,
  TextField,
  MenuItem,
  Typography,
} from "@mui/material";

import {
  DndContext,
  closestCenter
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

function Goals() {
  const { goals } = useGoals();

  const [items, setItems] = useState(goals);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex(i => i.id === active.id);
    const newIndex = items.findIndex(i => i.id === over.id);

    setItems(arrayMove(items, oldIndex, newIndex));
  }

  let filtered = items.filter(g =>
    g.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filter !== "all") {
    filtered = filtered.filter(g => g.status === filter);
  }

  return (
    <Layout>

      <Typography variant="h4" mb={2}>
        Goals
      </Typography>

      <Box display="flex" gap={2} mb={3} flexWrap="wrap">

        <TextField
          label="Search"
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ width: 150 }}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
          <MenuItem value="paused">Paused</MenuItem>
        </TextField>

      </Box>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={filtered} strategy={verticalListSortingStrategy}>

          <Box display="flex" flexWrap="wrap" gap={2}>
            {filtered.map(g => (
              <GoalCard key={g.id} goal={g} />
            ))}
          </Box>

        </SortableContext>
      </DndContext>

    </Layout>
  );
}

export default Goals;