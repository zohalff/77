import { Card, CardContent, Typography } from "@mui/material";

function StatsCard({ title, value }) {
  return (
    <Card sx={{ width: 200 }}>
      <CardContent>
        <Typography>{title}</Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  );
}

export default StatsCard;