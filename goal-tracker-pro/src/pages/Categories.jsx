import { useGoals } from "../context/GoalContext";
import { Box, Card, CardContent, Typography } from "@mui/material";

function Categories() {
  const { goals } = useGoals();

  const categories = [...new Set(goals.map((g) => g.category))];

  return (
    <Box sx={{ p: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
      {categories.map((cat) => {
        const count = goals.filter((g) => g.category === cat).length;

        return (
          <Card key={cat} sx={{ width: 250, p: 2 }}>
            <CardContent>
              <Typography variant="h6">{cat}</Typography>
              <Typography>{count} Goals</Typography>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
}

export default Categories;