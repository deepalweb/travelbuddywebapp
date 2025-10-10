#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting TravelBuddy deployment to Azure Static Web Apps...\n');

// Check if dist directory exists, if not build the project
if (!fs.existsSync('dist')) {
  console.log('📦 Building the project...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully!\n');
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

// Check if Azure SWA CLI is installed
try {
  execSync('swa --version', { stdio: 'pipe' });
} catch (error) {
  console.error('❌ Azure Static Web Apps CLI not found. Please install it first:');
  console.error('npm install -g @azure/static-web-apps-cli');
  process.exit(1);
}

console.log('🌐 Starting local Azure Static Web Apps emulator...');
console.log('📍 Your app will be available at: http://localhost:4280');
console.log('🛑 Press Ctrl+C to stop the server\n');

try {
  execSync('swa start dist --port 4280', { stdio: 'inherit' });
} catch (error) {
  if (error.signal !== 'SIGINT') {
    console.error('❌ Failed to start SWA emulator:', error.message);
    process.exit(1);
  }
}