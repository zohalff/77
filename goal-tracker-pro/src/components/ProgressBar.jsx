import { LinearProgress, Box, Typography } from "@mui/material";

function ProgressBar({ value }) {
  return (
    <Box>
      <Typography>Overall Progress</Typography>

      <LinearProgress
        variant="determinate"
        value={value}
        sx={{ height: 10, borderRadius: 5, mt: 1 }}
      />
    </Box>
  );
}

export default ProgressBar;