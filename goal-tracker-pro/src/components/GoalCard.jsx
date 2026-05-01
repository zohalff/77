import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  LinearProgress,
} from "@mui/material";

import { Link } from "react-router-dom";
import { useGoals } from "../context/GoalContext";

function GoalCard({ goal }) {
  const { addProgress, deleteGoal } = useGoals();

  const progressPercent = goal.target
    ? (goal.progress / goal.target) * 100
    : 0;

  return (
    <Card
      sx={{
        width: 300,
        borderRadius: 4,
        p: 1,
        transition: "0.2s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 15px 35px rgba(124,58,237,0.2)",
        },
      }}
    >
      <CardContent>
        {/* Title */}
        <Typography variant="h6" fontWeight={700}>
          {goal.title}
        </Typography>

        {/* Category */}
        <Typography
          sx={{
            fontSize: 13,
            opacity: 0.7,
            mt: 0.5,
          }}
        >
          {goal.category}
        </Typography>

        {/* Progress text */}
        <Typography sx={{ mt: 2 }}>
          {goal.progress} / {goal.target}
        </Typography>

        {/* Progress bar */}
        <LinearProgress
          variant="determinate"
          value={progressPercent}
          sx={{
            mt: 1.5,
            height: 8,
            borderRadius: 5,
            backgroundColor: "#e5e7eb",
            "& .MuiLinearProgress-bar": {
              background:
                "linear-gradient(90deg, #7c3aed, #2563eb)",
            },
          }}
        />

        {/* Status */}
        <Typography sx={{ mt: 1.5 }} variant="caption">
          Status: {goal.status}
        </Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            mt: 2,
            flexWrap: "wrap",
          }}
        >
          <Button
            variant="contained"
            size="small"
            onClick={() => addProgress(goal.id)}
          >
            + Progress
          </Button>
          <Button
  component={Link}
  to={`/goals/${goal.id}`}
>
  Details
</Button>

          <Button
            component={Link}
            to={`/goals/${goal.id}`}
            variant="outlined"
            size="small"
          >
            Details
          </Button>

          <Button
            component={Link}
            to={`/goals/edit/${goal.id}`}
            variant="outlined"
            size="small"
          >
            Edit
          </Button>

          <Button
            color="error"
            size="small"
            onClick={() => deleteGoal(goal.id)}
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default GoalCard;