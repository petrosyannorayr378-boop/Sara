#!/usr/bin/env node

/**
 * Port Management Utility for SARA
 * Helps manage port conflicts and find available ports
 */

const net = require('net');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

class PortManager {
  constructor() {
    this.defaultPort = 3000;
    this.maxAttempts = 10;
  }

  /**
   * Find an available port starting from the given port
   * @param {number} startPort - Port to start searching from
   * @param {number} maxAttempts - Maximum number of ports to check
   * @returns {Promise<number>} Available port number
   */
  async findAvailablePort(startPort = this.defaultPort, maxAttempts = this.maxAttempts) {
    for (let i = 0; i < maxAttempts; i++) {
      const port = startPort + i;
      const server = net.createServer();
      
      try {
        await new Promise((resolve, reject) => {
          server.listen(port, () => {
            server.close(() => resolve(port));
          });
          server.on('error', reject);
        });
        return port;
      } catch (error) {
        if (error.code !== 'EADDRINUSE') {
          throw error;
        }
        continue;
      }
    }
    
    throw new Error(`No available ports found starting from ${startPort}`);
  }

  /**
   * Check if a port is in use
   * @param {number} port - Port to check
   * @returns {Promise<boolean>} True if port is in use
   */
  async isPortInUse(port) {
    const server = net.createServer();
    
    try {
      await new Promise((resolve, reject) => {
        server.listen(port, () => {
          server.close(() => resolve(false));
        });
        server.on('error', reject);
      });
      return false;
    } catch (error) {
      return error.code === 'EADDRINUSE';
    }
  }

  /**
   * Get process information for a port (Windows)
   * @param {number} port - Port to check
   * @returns {Promise<Object>} Process information
   */
  async getProcessInfo(port) {
    try {
      const { stdout } = await execAsync(`netstat -ano | findstr :${port}`);
      const lines = stdout.trim().split('\n');
      
      const processes = lines.map(line => {
        const parts = line.trim().split(/\s+/);
        if (parts.length >= 5) {
          return {
            protocol: parts[0],
            localAddress: parts[1],
            foreignAddress: parts[2],
            state: parts[3],
            pid: parts[4]
          };
        }
        return null;
      }).filter(Boolean);

      return processes;
    } catch (error) {
      console.error('Error getting process info:', error.message);
      return [];
    }
  }

  /**
   * Kill process by PID (Windows)
   * @param {number} pid - Process ID
   * @returns {Promise<boolean>} Success status
   */
  async killProcess(pid) {
    try {
      await execAsync(`taskkill /PID ${pid} /F`);
      console.log(`✅ Process ${pid} killed successfully`);
      return true;
    } catch (error) {
      console.error(`❌ Failed to kill process ${pid}:`, error.message);
      return false;
    }
  }

  /**
   * Kill all processes using a specific port
   * @param {number} port - Port to free up
   * @returns {Promise<boolean>} Success status
   */
  async freePort(port) {
    const processes = await this.getProcessInfo(port);
    const listeningProcesses = processes.filter(p => p.state === 'LISTENING');
    
    if (listeningProcesses.length === 0) {
      console.log(`✅ Port ${port} is already free`);
      return true;
    }

    console.log(`🔍 Found ${listeningProcesses.length} process(es) using port ${port}`);
    
    for (const process of listeningProcesses) {
      await this.killProcess(process.pid);
    }

    // Verify port is free
    const isFree = !(await this.isPortInUse(port));
    if (isFree) {
      console.log(`✅ Port ${port} is now free`);
    } else {
      console.log(`❌ Port ${port} is still in use`);
    }

    return isFree;
  }

  /**
   * Display port status
   * @param {number} port - Port to check
   */
  async showPortStatus(port) {
    console.log(`\n🔍 Port ${port} Status:`);
    console.log('='.repeat(30));
    
    const isInUse = await this.isPortInUse(port);
    console.log(`Status: ${isInUse ? '❌ IN USE' : '✅ AVAILABLE'}`);
    
    if (isInUse) {
      const processes = await this.getProcessInfo(port);
      console.log(`\nProcesses using port ${port}:`);
      processes.forEach((process, index) => {
        console.log(`${index + 1}. PID: ${process.pid}, State: ${process.state}, Address: ${process.localAddress}`);
      });
    }
  }

  /**
   * Find and display available ports
   * @param {number} count - Number of available ports to find
   */
  async findAvailablePorts(count = 5) {
    console.log(`\n🔍 Finding ${count} available ports starting from ${this.defaultPort}:`);
    console.log('='.repeat(50));
    
    const availablePorts = [];
    let currentPort = this.defaultPort;
    
    while (availablePorts.length < count) {
      try {
        const port = await this.findAvailablePort(currentPort, 1);
        availablePorts.push(port);
        console.log(`✅ Port ${port} is available`);
        currentPort = port + 1;
      } catch (error) {
        console.log(`❌ No ports available starting from ${currentPort}`);
        break;
      }
    }
    
    return availablePorts;
  }
}

// CLI interface
if (require.main === module) {
  const portManager = new PortManager();
  const command = process.argv[2];
  const port = parseInt(process.argv[3]) || portManager.defaultPort;

  switch (command) {
    case 'check':
      portManager.showPortStatus(port);
      break;
    
    case 'free':
      portManager.freePort(port);
      break;
    
    case 'find':
      const count = parseInt(process.argv[3]) || 5;
      portManager.findAvailablePorts(count);
      break;
    
    case 'available':
      portManager.findAvailablePort().then(port => {
        console.log(`✅ Available port: ${port}`);
      });
      break;
    
    default:
      console.log(`
🚀 SARA Port Manager

Usage:
  node port-manager.js <command> [port/count]

Commands:
  check [port]     - Check if port is in use (default: 3000)
  free [port]      - Kill processes using port (default: 3000)
  find [count]     - Find available ports (default: 5)
  available        - Find single available port

Examples:
  node port-manager.js check 3000
  node port-manager.js free 3000
  node port-manager.js find 10
  node port-manager.js available
      `);
  }
}

module.exports = PortManager;
