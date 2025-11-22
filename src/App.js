import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box, Grid, Paper, Alert, CircularProgress, Tooltip, IconButton, Menu, MenuItem ,TextareaAutosize } from "@mui/material";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import html2canvas from "html2canvas";
import SketchUploader from "./components/SketchUploader";
import WireframePreview from "./components/WireframePreview";
import ColorPalette from "./components/ColorPalette";
import MicrocopyList from "./components/MicrocopyList";
import { callSecureApi } from "./api";

function App() {
    const [anchorEl, setAnchorEl] = useState(null);
    const samplePrompts = [
      "Create a login page for a mobile app",
      "Design a dashboard with charts and notifications",
      "Generate a signup form with email and password fields",
      "Build a profile page with avatar and bio section"
    ];
  const [prompt, setPrompt] = useState("");
  const [aiOutput, setAiOutput] = useState(null);
  const [sketchUrl, setSketchUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSketchUpload = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setSketchUrl(URL.createObjectURL(f));
      setSuccess("Sketch uploaded! Enter a prompt or click 'Generate AI Design' to continue.");
      setError("");
    }
  };

  const handleGenerate = async () => {
    setError("");
    setSuccess("");
    if (!prompt && !sketchUrl) {
      setError("Please enter a prompt or upload a sketch.");
      return;
    }
    setLoading(true);

    const inputText = prompt ? prompt : "Design idea based on uploaded sketch";
    const systemInstruction = `
Return ONLY valid JSON with the following structure:
{
  "wireframe": [{ "component": "Header", "type": "text", "content": "..." }, ...],
  "colors": ["#hex1", "#hex2", "..."],
  "microcopy": ["...","..."]
}
Do not include any explanatory text.
`;

    const combined = `${systemInstruction}\nUser prompt: ${inputText}`;

    try {
      const res = await callSecureApi(combined);
      let parsed = null;
      if (!res) {
        setAiOutput({ error: "Empty response" });
        setError("Empty response from AI.");
        setLoading(false);
        return;
      }
      if (typeof res === "string") {
        try {
          parsed = JSON.parse(res);
        } catch (err) {
          const start = res.indexOf("{");
          const end = res.lastIndexOf("}");
          if (start !== -1 && end !== -1) {
            try {
              parsed = JSON.parse(res.substring(start, end + 1));
            } catch (e) {
              parsed = { raw: res, error: "Could not parse JSON" };
              setError("Could not parse AI response.");
            }
          } else {
            parsed = { raw: res };
            setError("Malformed AI response.");
          }
        }
      } else parsed = res;
      setAiOutput(parsed);
      setSuccess("Design generated successfully!");
    } catch (err) {
      setError("API error: " + (err.response?.data?.error || err.message));
    }
    setLoading(false);
  };

  const handleExportPNG = () => {
    const node = document.querySelector("#preview");
    if (!node) {
      setError("Nothing to export.");
      return;
    }
    html2canvas(node).then((canvas) => {
      const link = document.createElement("a");
      link.download = "ai-design-preview.png";
      link.href = canvas.toDataURL();
      link.click();
      setSuccess("PNG exported successfully!");
    });
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #e3f2fd 0%, #fff 100%)" }}>
      <Container maxWidth="md" sx={{ pt: 5, pb: 5 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 5 }}>
                          <Typography variant="h4" gutterBottom align="center" fontWeight={700} mb={0}>
            AI-Powered Design Assistant
          </Typography>
           <Tooltip title="Prompt writing tips">
              <IconButton onClick={e => setAnchorEl(e.currentTarget)} sx={{ ml: 1 }}>
                <InfoOutlinedIcon color="primary" />
              </IconButton>
            </Tooltip>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <Box sx={{ px: 2, py: 1}}>
                <Typography variant="subtitle2" gutterBottom>Prompt Tips</Typography>
                <Typography variant="body2" gutterBottom>
                  - Be specific about the UI you want.<br />
                  - Mention layout, components, and style.<br />
                  - Example: "Create a login page with username, password, and submit button."
                </Typography>
                <Typography variant="subtitle2" sx={{ mt: 1 }}>Sample Prompts</Typography>
                {samplePrompts.map((sp, i) => (
                  <MenuItem key={i} onClick={() => { setPrompt(sp); setAnchorEl(null); }}>
                    {sp}
                  </MenuItem>
                ))}
              </Box>
            </Menu>
          </Box>


          {/* Alert always visible above input/button area */}
          {(error || success) && (
            <Box sx={{ mb: 2 }}>
              {error && <Alert severity="error">{error}</Alert>}
              {success && <Alert severity="success">{success}</Alert>}
            </Box>
          )}

          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap", alignItems: "center" }}>
            <TextField
              fullWidth
              label="Enter your design prompt"
              variant="outlined"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={samplePrompts[0]}
              sx={{ flex: 1, minWidth: 220 }}
              InputProps={{
    inputComponent: TextareaAutosize,
  }}
  inputProps={{
    minRows: 1,
    style: {
      resize: "none",
    },
  }}
               multiline
             
            />
           
            <SketchUploader onUpload={handleSketchUpload} />
          </Box>

          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
            <Tooltip title="Generate wireframe, colors, and microcopy">
              <span>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleGenerate}
                  disabled={loading}
                  sx={{ borderRadius: 2, minWidth: 180 }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "Generate AI Design"}
                </Button>
              </span>
            </Tooltip>
            {aiOutput && (
              <Tooltip title="Download wireframe preview as PNG">
                <span>
                  <Button variant="outlined" onClick={handleExportPNG} sx={{ borderRadius: 2, minWidth: 180 }}>
                    Export Preview as PNG
                  </Button>
                </span>
              </Tooltip>
            )}
          </Box>

          {sketchUrl && (
            <Paper sx={{ p: 2, mb: 2, borderRadius: 3, background: "#f5f5f5" }} elevation={2}>
              <Typography variant="subtitle1">Uploaded Sketch Preview:</Typography>
              <img src={sketchUrl} alt="Sketch" style={{ width: "100%", maxHeight: 300, objectFit: "contain", borderRadius: 8 }} />
            </Paper>
          )}

          {aiOutput && (
            <Paper id="preview" sx={{ p: 3, borderRadius: 3, background: "#fafafa" }} elevation={2}>
              <Typography variant="h6" fontWeight={600} gutterBottom>AI-Generated Design Preview</Typography>
              <WireframePreview wireframe={aiOutput.wireframe} />
              <ColorPalette colors={aiOutput.colors} />
              <MicrocopyList microcopy={aiOutput.microcopy} />
              {aiOutput.raw && <Box sx={{ mt: 2, whiteSpace: "pre-wrap" }}><Typography variant="body2">{aiOutput.raw}</Typography></Box>}
            </Paper>
          )}
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
