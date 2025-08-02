#!/usr/bin/env node

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

const log = (color, message) => {
  console.log(`${color}${message}${colors.reset}`);
};

const logHeader = (message) => {
  console.log(`\n${colors.bright}${colors.cyan}${'='.repeat(60)}${colors.reset}`);
  console.log(`${colors.bright}${colors.cyan}${message}${colors.reset}`);
  console.log(`${colors.bright}${colors.cyan}${'='.repeat(60)}${colors.reset}\n`);
};

const logStep = (step, message) => {
  console.log(`${colors.yellow}${step}${colors.reset} ${message}`);
};

const logSuccess = (message) => {
  console.log(`${colors.green}✅ ${message}${colors.reset}`);
};

const logError = (message) => {
  console.log(`${colors.red}❌ ${message}${colors.reset}`);
};

const logInfo = (message) => {
  console.log(`${colors.blue}ℹ️  ${message}${colors.reset}`);
};

// Check if .env file exists
const checkEnvFile = () => {
  const envPath = join(__dirname, 'backend', '.env');
  if (!fs.existsSync(envPath)) {
    logError('.env file not found in backend directory!');
    logInfo('Please create a .env file with the following variables:');
    console.log(`
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
    `);
    return false;
  }
  return true;
};

// Run command and return promise
const runCommand = (command, args = [], cwd = process.cwd()) => {
  return new Promise((resolve, reject) => {
    logStep('Running:', `${command} ${args.join(' ')}`);
    
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: true
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
};

// Install dependencies for a directory
const installDeps = async (dir, name) => {
  try {
    logStep('Installing dependencies for:', name);
    await runCommand('npm', ['install'], join(__dirname, dir));
    logSuccess(`${name} dependencies installed`);
  } catch (error) {
    logError(`Failed to install ${name} dependencies: ${error.message}`);
    throw error;
  }
};

// Setup database
const setupDatabase = async () => {
  try {
    logStep('Setting up database with Cloudinary...');
    await runCommand('npm', ['run', 'upload:images'], join(__dirname, 'backend'));
    await runCommand('npm', ['run', 'setup:cloudinary'], join(__dirname, 'backend'));
    logSuccess('Database setup completed');
  } catch (error) {
    logError(`Database setup failed: ${error.message}`);
    throw error;
  }
};

// Verify setup
const verifySetup = async () => {
  try {
    logStep('Verifying setup...');
    await runCommand('npm', ['run', 'check'], join(__dirname, 'backend'));
    logSuccess('Setup verification completed');
  } catch (error) {
    logError(`Setup verification failed: ${error.message}`);
    throw error;
  }
};

// Start all services
const startServices = async () => {
  try {
    logStep('Starting all services...');
    
    // Start backend
    const backend = spawn('npm', ['run', 'dev'], {
      cwd: join(__dirname, 'backend'),
      stdio: 'pipe',
      shell: true
    });
    
    backend.stdout.on('data', (data) => {
      process.stdout.write(`${colors.blue}[Backend]${colors.reset} ${data}`);
    });
    
    backend.stderr.on('data', (data) => {
      process.stderr.write(`${colors.red}[Backend Error]${colors.reset} ${data}`);
    });

    // Start frontend
    const frontend = spawn('npm', ['run', 'dev'], {
      cwd: join(__dirname, 'frontend'),
      stdio: 'pipe',
      shell: true
    });
    
    frontend.stdout.on('data', (data) => {
      process.stdout.write(`${colors.green}[Frontend]${colors.reset} ${data}`);
    });
    
    frontend.stderr.on('data', (data) => {
      process.stderr.write(`${colors.red}[Frontend Error]${colors.reset} ${data}`);
    });

    // Start dashboard
    const dashboard = spawn('npm', ['run', 'dev'], {
      cwd: join(__dirname, 'dashboard'),
      stdio: 'pipe',
      shell: true
    });
    
    dashboard.stdout.on('data', (data) => {
      process.stdout.write(`${colors.magenta}[Dashboard]${colors.reset} ${data}`);
    });
    
    dashboard.stderr.on('data', (data) => {
      process.stderr.write(`${colors.red}[Dashboard Error]${colors.reset} ${data}`);
    });

    logSuccess('All services started successfully!');
    logInfo('Press Ctrl+C to stop all services');
    
    // Handle graceful shutdown
    process.on('SIGINT', () => {
      logInfo('Shutting down all services...');
      backend.kill();
      frontend.kill();
      dashboard.kill();
      process.exit(0);
    });

  } catch (error) {
    logError(`Failed to start services: ${error.message}`);
    throw error;
  }
};

// Show available commands
const showHelp = () => {
  console.log(`
${colors.bright}${colors.cyan}CareSync Hospital Management System - Master Script${colors.reset}

${colors.yellow}Available Commands:${colors.reset}

${colors.green}1. Full Setup & Start:${colors.reset}
   node run-all.js

${colors.green}2. Install Dependencies Only:${colors.reset}
   node run-all.js install

${colors.green}3. Setup Database Only:${colors.reset}
   node run-all.js setup

${colors.green}4. Start Services Only:${colors.reset}
   node run-all.js start

${colors.green}5. Verify Setup Only:${colors.reset}
   node run-all.js check

${colors.green}6. Show Help:${colors.reset}
   node run-all.js help

${colors.yellow}Individual Backend Commands:${colors.reset}
   cd backend
   npm run upload:images      # Upload images to Cloudinary
   npm run setup:cloudinary   # Setup database with Cloudinary URLs
   npm run setup              # Setup with local file paths
   npm run setup:admin        # Add admin only
   npm run setup:doctors      # Add doctors only
   npm run check              # Verify current setup
   npm run dev                # Start backend server

${colors.yellow}Frontend Commands:${colors.reset}
   cd frontend
   npm run dev                # Start frontend server

${colors.yellow}Dashboard Commands:${colors.reset}
   cd dashboard
   npm run dev                # Start dashboard server

${colors.yellow}Login Credentials:${colors.reset}
   Admin: admin@gmail.com / 123456789
   Doctors: [email] / doctor123

${colors.yellow}Access URLs:${colors.reset}
   Frontend: http://localhost:5173
   Dashboard: http://localhost:5174
   Backend API: http://localhost:4000
`);
};

// Main function
const main = async () => {
  const command = process.argv[2] || 'all';

  logHeader('CareSync Hospital Management System');

  try {
    switch (command) {
      case 'install':
        logHeader('Installing Dependencies');
        await installDeps('backend', 'Backend');
        await installDeps('frontend', 'Frontend');
        await installDeps('dashboard', 'Dashboard');
        logSuccess('All dependencies installed successfully!');
        break;

      case 'setup':
        logHeader('Setting Up Database');
        if (!checkEnvFile()) {
          process.exit(1);
        }
        await setupDatabase();
        await verifySetup();
        logSuccess('Database setup completed successfully!');
        break;

      case 'check':
        logHeader('Verifying Setup');
        if (!checkEnvFile()) {
          process.exit(1);
        }
        await verifySetup();
        break;

      case 'start':
        logHeader('Starting All Services');
        await startServices();
        break;

      case 'help':
        showHelp();
        break;

      case 'all':
      default:
        logHeader('Full Setup & Start');
        
        // Check environment
        if (!checkEnvFile()) {
          process.exit(1);
        }

        // Install dependencies
        await installDeps('backend', 'Backend');
        await installDeps('frontend', 'Frontend');
        await installDeps('dashboard', 'Dashboard');

        // Setup database
        await setupDatabase();
        await verifySetup();

        // Start services
        await startServices();
        break;
    }
  } catch (error) {
    logError(`Operation failed: ${error.message}`);
    process.exit(1);
  }
};

// Run the script
main().catch((error) => {
  logError(`Script failed: ${error.message}`);
  process.exit(1);
}); 