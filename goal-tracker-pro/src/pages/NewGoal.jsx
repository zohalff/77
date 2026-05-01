import { useState } from "react";
import { useGoals } from "../context/GoalContext";

import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  MenuItem,
  Typography,
} from "@mui/material";

function NewGoal() {
  const { addGoal } = useGoals();

  const [form, setForm] = useState({
    title: "",
    category: "Study",
    type: "count",
    target: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!form.title || !form.target) return;

    addGoal(form);

    setForm({
      title: "",
      category: "Study",
      type: "count",
      target: "",
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ maxWidth: 500, mx: "auto", p: 2 }}>
        <CardContent>
          <Typography variant="h5" fontWeight={800}>
            New Goal
          </Typography>

          <TextField
            fullWidth
            name="title"
            label="Title"
            value={form.title}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />

          <TextField
            select
            fullWidth
            name="category"
            label="Category"
            value={form.category}
            onChange={handleChange}
            sx={{ mt: 2 }}
          >
            <MenuItem value="Study">Study</MenuItem>
            <MenuItem value="Health">Health</MenuItem>
            <MenuItem value="Work">Work</MenuItem>
            <MenuItem value="Personal">Personal</MenuItem>
          </TextField>

          <TextField
            fullWidth
            name="target"
            label="Target"
            type="number"
            value={form.target}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={handleSubmit}
          >
            Create Goal
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default NewGoal;