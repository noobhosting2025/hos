
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());

// serve frontend
app.use('/', express.static(path.join(__dirname, '../frontend')));

// admin endpoint stub (Render-friendly)
app.post('/api/admin/create', (req, res)=>{
  // Render cannot run Pterodactyl Wings; this is frontend-only demo
  res.json({ok:true, info:"This API should point to your VPS Pterodactyl node."});
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log("Render template running on", port));
