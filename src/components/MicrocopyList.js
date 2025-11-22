import React from "react";
import { Typography } from "@mui/material";

export default function MicrocopyList({ microcopy }) {
  if (!microcopy) return null;
  return (
    <div style={{ marginTop: 16 }}>
      <Typography variant="subtitle1">Microcopy:</Typography>
      <ul>
        {microcopy.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
