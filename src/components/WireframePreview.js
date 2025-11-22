import React from "react";
import { Box, Typography } from "@mui/material";

export default function WireframePreview({ wireframe }) {
  if (!wireframe) return null;
  return (
    <Box>
      <Typography variant="subtitle1">Wireframe:</Typography>
      {wireframe.map((c, idx) => (
        <Box key={idx} sx={{ border: "1px dashed gray", p: 1, my: 1, borderRadius: 1 }}>
          <Typography>
            <strong>Component:</strong> {c.component} | <strong>Type:</strong> {c.type} | <strong>Content:</strong> {c.content}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
