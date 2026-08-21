import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handle form submission
app.post('/api/project-requests', (req, res) => {
  console.log('Project request received:', req.body);
  res.json({
    success: true,
    message: 'Thank you! Your project request has been received.'
  });
});

// Fallback for direct form POST
app.post('/', (req, res) => {
  console.log('Project request received:', req.body);
  res.redirect('/?submitted=true');
});

// Serve static assets from root directory
app.use(express.static(__dirname));

// Custom 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Neka.ng server running on http://0.0.0.0:${PORT}`);
});
