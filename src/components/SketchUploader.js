import React from "react";
import { Button } from "@mui/material";

export default function SketchUploader({ onUpload }) {
  return (
    <Button variant="contained" component="label">
      Upload Sketch
      <input type="file" accept="image/*" hidden onChange={onUpload} />
    </Button>
  );
}
