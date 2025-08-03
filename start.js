const concurrently = require('concurrently');
const path = require('path');
const fs = require('fs');

// Check if .env file exists in backend, if not create it from .env.example
const envPath = path.join(__dirname, 'backend', '.env');
const envExamplePath = path.join(__dirname, 'backend', '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('Creating .env file from .env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('Please update the .env file with your API keys before running the application.');
}

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'backend', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  console.log('Creating uploads directory...');
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Create exports directory if it doesn't exist
const exportsDir = path.join(__dirname, 'backend', 'exports');
if (!fs.existsSync(exportsDir)) {
  console.log('Creating exports directory...');
  fs.mkdirSync(exportsDir, { recursive: true });
}

// Start both frontend and backend
console.log('Starting Smart MindMapper application...');

concurrently([
  { 
    command: 'npm run dev', 
    name: 'backend', 
    cwd: path.join(__dirname, 'backend'),
    prefixColor: 'blue'
  },
  { 
    command: 'npm run dev', 
    name: 'frontend', 
    cwd: path.join(__dirname, 'frontend'),
    prefixColor: 'green'
  }
], {
  prefix: 'name',
  killOthers: ['failure', 'success'],
  restartTries: 3,
  restartDelay: 1000
}).then(
  () => console.log('All processes exited successfully.'),
  (error) => console.error('One or more processes failed:', error)
);