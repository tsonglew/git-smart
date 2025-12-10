#!/usr/bin/env node

import { GitSmart } from './index';

const args = process.argv.slice(2);
const gitSmart = new GitSmart();

if (args.length === 0) {
  console.log('Usage: git-smart <git-command> [args...]');
  console.log('');
  console.log('Special commands:');
  console.log('  git-smart init     - Create a default configuration file');
  console.log('  git-smart config   - Show current configuration');
  console.log('');
  console.log('Examples:');
  console.log('  git-smart status');
  console.log('  git-smart commit -m "message"');
  console.log('  git-smart push origin main');
  process.exit(0);
}

const command = args[0];

if (command === 'init') {
  gitSmart.initConfig();
  process.exit(0);
}

if (command === 'config') {
  gitSmart.showConfig();
  process.exit(0);
}

gitSmart.run(args);
