import express from 'express';
import cors from 'cors';
import axios from 'axios';
import path from 'path';
import { configDotenv } from 'dotenv';
import { fileURLToPath } from 'url';

configDotenv();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const EVOLUTION_URL = process.env.EVOLUTION_URL;
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY;

app.use(express.json());
app.use(cors({
  origin: '*',
}));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

app.get('/instancias', async (req, res) => {
  const config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: `${EVOLUTION_URL}/instance/fetchInstances`,
    headers: {
      'apiKey': EVOLUTION_API_KEY
    }
  }

  const response = await axios.request(config)
  const data = response.data.map(item => ({
    id: item.id,
    name: item.name,
    connectionStatus: item.connectionStatus,
    ownerJid: item.ownerJid,
    profileName: item.profileName,
    profilePicUrl: item.profilePicUrl,
    disconnectionReasonCode: item.disconnectionReasonCode,
    // disconnectionObject: JSON.parse(item.disconnectionObject),
    disconnectionAt: item.disconnectionAt,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt
  }));

  res.json(data);
});

app.get('/instancias/:name/conectar', async (req, res) => {
  const { name } = req.params;

  const config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: `${EVOLUTION_URL}/instance/connect/${name}`,
    headers: {
      'apiKey': EVOLUTION_API_KEY
    }
  }

  const response = await axios.request(config);

  res.json(response.data);
});

app.get('/instancias/:name/status', async (req, res) => {
  const { name } = req.params;

  const config = {
    method: 'get',
    maxBodyLength: Infinity,
    url: `${EVOLUTION_URL}/instance/connectionState/${name}`,
    headers: {
      'apiKey': EVOLUTION_API_KEY
    }
  }

  const response = await axios.request(config);

  res.json(response.data);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
