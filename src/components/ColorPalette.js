import React from "react";
import { Grid, Box, Typography } from "@mui/material";

export default function ColorPalette({ colors }) {
  if (!colors) return null;
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle1">Color Palette:</Typography>
      <Grid container spacing={1} sx={{ mt: 1 }}>
        {colors.map((color, idx) => (
          <Grid item key={idx}>
            <Box sx={{ width: 50, height: 50, backgroundColor: color, border: "1px solid #000", borderRadius: 1 }} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
