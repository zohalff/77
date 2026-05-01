import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGoals } from "../context/GoalContext";

import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
} from "@mui/material";

function EditGoal() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { goals, setGoals } = useGoals();

  const goal = goals.find((g) => g.id === Number(id));

  const [form, setForm] = useState({
    title: "",
    category: "",
    target: 0,
  });

  useEffect(() => {
    if (goal) {
      setForm({
        title: goal.title,
        category: goal.category,
        target: goal.target,
      });
    }
  }, [goal]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === Number(id)
          ? {
              ...g,
              title: form.title,
              category: form.category,
              target: Number(form.target),
            }
          : g
      )
    );

    navigate("/goals");
  };

  if (!goal) return <h3>Goal not found</h3>;

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ maxWidth: 600, mx: "auto", p: 2 }}>
        <CardContent>
          <Typography variant="h4" fontWeight={700}>
            Edit Goal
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
            fullWidth
            name="category"
            label="Category"
            value={form.category}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />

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
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default EditGoal;