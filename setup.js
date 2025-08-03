const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Define paths
const rootDir = __dirname;
const frontendDir = path.join(rootDir, 'frontend');
const backendDir = path.join(rootDir, 'backend');

// Create necessary directories if they don't exist
const dirs = [
  path.join(backendDir, 'uploads'),
  path.join(backendDir, 'exports'),
  path.join(backendDir, 'src', 'routes')
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    console.log(`Creating directory: ${dir}`);
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Check if .env file exists in backend, if not create it from .env.example
const envPath = path.join(backendDir, '.env');
const envExamplePath = path.join(backendDir, '.env.example');

if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
  console.log('Creating .env file from .env.example...');
  fs.copyFileSync(envExamplePath, envPath);
  console.log('Please update the .env file with your API keys before running the application.');
}

// Install dependencies
console.log('\n=== Installing root dependencies ===');
try {
  execSync('npm install', { stdio: 'inherit', cwd: rootDir });
} catch (error) {
  console.error('Error installing root dependencies:', error.message);
  process.exit(1);
}

console.log('\n=== Installing backend dependencies ===');
try {
  execSync('npm install', { stdio: 'inherit', cwd: backendDir });
} catch (error) {
  console.error('Error installing backend dependencies:', error.message);
  process.exit(1);
}

console.log('\n=== Installing frontend dependencies ===');
try {
  execSync('npm install', { stdio: 'inherit', cwd: frontendDir });
} catch (error) {
  console.error('Error installing frontend dependencies:', error.message);
  process.exit(1);
}

console.log('\n=== Setup completed successfully! ===');
console.log('\nTo start the application, run:');
console.log('  npm start');
console.log('\nMake sure to update the .env file in the backend directory with your API keys.');