const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Data file path
const dataFile = path.join(__dirname, 'timetable-data.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Helper function to read timetable data
function readTimetableData() {
    try {
        const data = fs.readFileSync(dataFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading timetable data:', error);
        return [];
    }
}

// Helper function to write timetable data
function writeTimetableData(data) {
    try {
        fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing timetable data:', error);
        return false;
    }
}

// API Routes

// GET /api/timetable - Get all timetable entries
app.get('/api/timetable', (req, res) => {
    const timetableData = readTimetableData();
    const { date, month, year } = req.query;
    
    let filteredData = timetableData;
    
    // Filter by specific date
    if (date) {
        filteredData = timetableData.filter(entry => entry.date === date);
    }
    // Filter by month and year
    else if (month && year) {
        filteredData = timetableData.filter(entry => {
            if (!entry.date) return false;
            const entryDate = new Date(entry.date);
            return entryDate.getMonth() === parseInt(month) - 1 && entryDate.getFullYear() === parseInt(year);
        });
    }
    // Filter by year only
    else if (year) {
        filteredData = timetableData.filter(entry => {
            if (!entry.date) return false;
            const entryDate = new Date(entry.date);
            return entryDate.getFullYear() === parseInt(year);
        });
    }
    
    res.json(filteredData);
});

// POST /api/timetable - Add new timetable entry
app.post('/api/timetable', (req, res) => {
    const { title, time, description, day, date } = req.body;
    
    if (!title || !time || !day || !date) {
        return res.status(400).json({ error: 'Title, time, day, and date are required' });
    }
    
    const timetableData = readTimetableData();
    const newEntry = {
        id: Date.now().toString(),
        title,
        time,
        description: description || '',
        day,
        date,
        createdAt: new Date().toISOString()
    };
    
    timetableData.push(newEntry);
    
    if (writeTimetableData(timetableData)) {
        res.status(201).json(newEntry);
    } else {
        res.status(500).json({ error: 'Failed to save timetable entry' });
    }
});

// PUT /api/timetable/:id - Update timetable entry
app.put('/api/timetable/:id', (req, res) => {
    const { id } = req.params;
    const { title, time, description, day, date } = req.body;
    
    const timetableData = readTimetableData();
    const entryIndex = timetableData.findIndex(entry => entry.id === id);
    
    if (entryIndex === -1) {
        return res.status(404).json({ error: 'Timetable entry not found' });
    }
    
    // Update the entry
    timetableData[entryIndex] = {
        ...timetableData[entryIndex],
        title: title || timetableData[entryIndex].title,
        time: time || timetableData[entryIndex].time,
        description: description !== undefined ? description : timetableData[entryIndex].description,
        day: day || timetableData[entryIndex].day,
        date: date || timetableData[entryIndex].date,
        updatedAt: new Date().toISOString()
    };
    
    if (writeTimetableData(timetableData)) {
        res.json(timetableData[entryIndex]);
    } else {
        res.status(500).json({ error: 'Failed to update timetable entry' });
    }
});

// DELETE /api/timetable/:id - Delete timetable entry
app.delete('/api/timetable/:id', (req, res) => {
    const { id } = req.params;
    
    const timetableData = readTimetableData();
    const entryIndex = timetableData.findIndex(entry => entry.id === id);
    
    if (entryIndex === -1) {
        return res.status(404).json({ error: 'Timetable entry not found' });
    }
    
    const deletedEntry = timetableData.splice(entryIndex, 1)[0];
    
    if (writeTimetableData(timetableData)) {
        res.json({ message: 'Timetable entry deleted successfully', deletedEntry });
    } else {
        res.status(500).json({ error: 'Failed to delete timetable entry' });
    }
});

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Timetable server running on http://0.0.0.0:${PORT}`);
});

