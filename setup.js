#!/usr/bin/env node

import { execSync } from "child_process";
import fs from "fs";
import path from "path";

console.log("🚀 Setting up Fluxo Creative Agency Website...\n");

// Function to run commands
const runCommand = (command, cwd = process.cwd()) => {
  try {
    execSync(command, { cwd, stdio: "inherit" });
    return true;
  } catch (error) {
    console.error(`❌ Error running command: ${command}`);
    return false;
  }
};

// Function to copy file if it doesn't exist
const copyEnvFile = (source, destination) => {
  if (!fs.existsSync(destination)) {
    fs.copyFileSync(source, destination);
    console.log(`✅ Created ${destination}`);
  } else {
    console.log(`ℹ️  ${destination} already exists`);
  }
};

console.log("📦 Installing dependencies...");
if (!runCommand("npm install")) {
  process.exit(1);
}

console.log("\n📦 Installing frontend dependencies...");
if (!runCommand("npm install", "./frontend")) {
  process.exit(1);
}

console.log("\n📦 Installing backend dependencies...");
if (!runCommand("npm install", "./backend")) {
  process.exit(1);
}

console.log("\n📄 Setting up environment files...");
copyEnvFile("./frontend/.env.example", "./frontend/.env");
copyEnvFile("./backend/.env.example", "./backend/.env");

console.log("\n🗄️  Setting up database...");
if (!runCommand("npm run setup", "./backend")) {
  console.log(
    "⚠️  Database setup failed. You may need to configure MongoDB first."
  );
}

console.log("\n✨ Setup complete! Here's what to do next:\n");
console.log("1. 📝 Edit backend/.env with your MongoDB URI and email settings");
console.log("2. 📝 Edit frontend/.env if needed");
console.log('3. 🚀 Run "npm run dev" to start both servers');
console.log("4. 🌐 Visit http://localhost:3000 to see your site");
console.log("5. 👨‍💼 Visit http://localhost:3000/admin to access admin panel");
console.log("\n📚 Check DEPLOYMENT.md for production deployment instructions");
console.log("\n🎉 Happy coding with Fluxo!");
