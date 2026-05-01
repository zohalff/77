import { useParams } from "react-router-dom";
import { useGoals } from "../context/GoalContext";

import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
} from "@mui/material";

function GoalDetails() {
  const { id } = useParams();
  const { goals } = useGoals();

  const goal = goals.find((g) => g.id === Number(id));

  if (!goal) {
    return (
      <Box p={4}>
        <Typography variant="h5">
          Goal not found
        </Typography>
      </Box>
    );
  }

  const progressPercent =
    (goal.progress / goal.target) * 100;

  return (
    <Box sx={{ p: 4 }}>
      <Card
        sx={{
          p: 3,
          borderRadius: 4,
        }}
      >
        <CardContent>
          <Typography variant="h4" fontWeight={800}>
            {goal.title}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Category: {goal.category}
          </Typography>

          <Typography>
            Progress: {goal.progress} / {goal.target}
          </Typography>

          <Typography>
            Status: {goal.status}
          </Typography>

          <Box sx={{ mt: 3 }}>
            <LinearProgress
              variant="determinate"
              value={progressPercent}
              sx={{
                height: 12,
                borderRadius: 10,
              }}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default GoalDetails;