import app from './app.js';

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, (error) => {
  if (error) throw error; // e.g. EADDRINUSE
  console.log(`API on http://localhost:${PORT}`);
});