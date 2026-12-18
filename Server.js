

const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const skills = [
{ id: 1, title: 'Article Writing', price: 50, description: 'Jifunze kuandika makala' },
{ id: 2, title: 'Video Editing', price: 50, description: 'Jifunze kuhariri video' },
{ id: 3, title: 'Graphic Design', price: 50, description: 'Jifunze design' }
];

app.get('/api/skills', (req, res) => { res.json(skills); });
app.get('/api/courses', (req, res) => { res.json(skills); });
app.post('/api/pay', (req, res) => { res.json({success: true, message: 'STK Push imetumwa'}); });
app.post('/api/report', (req, res) => { res.json({success: true, message: 'Ripoti imepokelewa'}); });
app.get('/health', (req, res) => res.send('OK'));
app.get('*', (req, res) => { res.sendFile(path.join(__dirname, 'index.html')); });
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running'));
