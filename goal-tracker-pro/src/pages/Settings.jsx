import { useGoals } from "../context/GoalContext";

import { Box, Button } from "@mui/material";

function Settings() {
  const { goals, setGoals } = useGoals();

  const exportData = () => {
    const data = JSON.stringify(goals);
    const blob = new Blob([data], { type: "application/json" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "goals.json";
    a.click();
  };

  const importData = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      setGoals(data);
    };

    reader.readAsText(file);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Button variant="contained" onClick={exportData}>
        Export Data
      </Button>

      <input type="file" onChange={importData} />
    </Box>
  );
}

export default Settings;