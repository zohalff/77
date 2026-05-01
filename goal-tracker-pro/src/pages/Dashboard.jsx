import Layout from "../components/Layout";
import { useGoals } from "../context/GoalContext";

import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Button,
} from "@mui/material";

import { Link } from "react-router-dom";

function Dashboard() {
  const { goals, xp, addProgress } = useGoals();

  const total = goals.length;

  const completed = goals.filter(
    (g) => g.status === "completed"
  ).length;

  const active = goals.filter(
    (g) => g.status === "active"
  ).length;

  const progressPercent =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <Layout>
      <Box
        sx={{
          minHeight: "100vh",
          p: 3,
          background:
            "linear-gradient(135deg, #0f172a, #1e293b)",
          color: "#fff",
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            fontWeight={900}
            sx={{
              background:
                "linear-gradient(90deg,#7c3aed,#2563eb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Dashboard
          </Typography>

          <Typography sx={{ opacity: 0.7 }}>
            Track your progress like a pro 🚀
          </Typography>
        </Box>

        {/* Cards */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Total Goals", value: total },
            { label: "Completed", value: completed },
            { label: "Active", value: active },
            { label: "XP", value: xp },
          ].map((item) => (
            <Card
              key={item.label}
              sx={{
                flex: 1,
                minWidth: 200,
                background:
                  "rgba(255,255,255,0.05)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <CardContent>
                <Typography sx={{ opacity: 0.7 }}>
                  {item.label}
                </Typography>

                <Typography
                  variant="h4"
                  fontWeight={900}
                  sx={{ mt: 1 }}
                >
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Progress */}
        <Card
          sx={{
            mt: 4,
            p: 2,
            borderRadius: 4,
            background:
              "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Typography fontWeight={800}>
            Overall Progress
          </Typography>

          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{
              mt: 2,
              height: 10,
              borderRadius: 5,
              backgroundColor: "#1e293b",
              "& .MuiLinearProgress-bar": {
                background:
                  "linear-gradient(90deg,#7c3aed,#2563eb)",
              },
            }}
          />

          <Typography sx={{ mt: 2, opacity: 0.8 }}>
            {progressPercent}% Complete
          </Typography>
        </Card>

        {/* Quick Goals */}
        <Box sx={{ mt: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
          {goals.slice(0, 3).map((g) => (
            <Card
              key={g.id}
              sx={{
                width: 280,
                background:
                  "rgba(255,255,255,0.05)",
                borderRadius: 4,
              }}
            >
              <CardContent>
                <Typography fontWeight={800}>
                  {g.title}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  {g.progress} / {g.target}
                </Typography>

                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => addProgress(g.id)}
                >
                  + Progress
                </Button>

                <Button
                  component={Link}
                  to={`/goals/${g.id}`}
                  sx={{ mt: 1, ml: 1 }}
                >
                  Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Layout>
  );
}

export default Dashboard;