const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data', 'equipment.json');

app.use(cors());
app.use(express.json());

if (!fs.existsSync(path.dirname(DATA_FILE))) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

function readData() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/equipment', (req, res) => {
  try {
    const equipment = readData();
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch equipment' });
  }
});

app.post('/api/equipment', (req, res) => {
  try {
    const { name, type, status, lastCleanedDate } = req.body;

    if (!name || !type || !status || !lastCleanedDate) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const validTypes = ['Machine', 'Vessel', 'Tank', 'Mixer'];
    const validStatuses = ['Active', 'Inactive', 'Under Maintenance'];

    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: 'Invalid type' });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const equipment = readData();
    const newEquipment = {
      id: Date.now().toString(),
      name,
      type,
      status,
      lastCleanedDate
    };

    equipment.push(newEquipment);
    writeData(equipment);

    res.status(201).json(newEquipment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add equipment' });
  }
});

app.put('/api/equipment/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, type, status, lastCleanedDate } = req.body;

    if (!name || !type || !status || !lastCleanedDate) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const validTypes = ['Machine', 'Vessel', 'Tank', 'Mixer'];
    const validStatuses = ['Active', 'Inactive', 'Under Maintenance'];

    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: 'Invalid type' });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const equipment = readData();
    const index = equipment.findIndex(item => item.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    equipment[index] = {
      id,
      name,
      type,
      status,
      lastCleanedDate
    };

    writeData(equipment);
    res.json(equipment[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update equipment' });
  }
});

app.delete('/api/equipment/:id', (req, res) => {
  try {
    const { id } = req.params;
    const equipment = readData();
    const filteredEquipment = equipment.filter(item => item.id !== id);

    if (equipment.length === filteredEquipment.length) {
      return res.status(404).json({ error: 'Equipment not found' });
    }

    writeData(filteredEquipment);
    res.json({ message: 'Equipment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete equipment' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
