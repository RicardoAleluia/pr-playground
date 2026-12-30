#!/usr/bin/env node
import { readdir } from 'node:fs/promises';

const dir = new URL('../commands/', import.meta.url);
const names = (await readdir(dir))
  .filter((file) => file.endsWith('.js'))
  .map((file) => file.slice(0, -3))
  .sort();

const load = (name) => import(new URL(`${name}.js`, dir).href);
const [name, ...args] = process.argv.slice(2);

if (!name || name === 'help') {
  console.log('Usage: mini <command> [args]\n');
  for (const command of names) {
    const { description } = await load(command);
    console.log(`  ${command.padEnd(16)}${description}`);
  }
} else if (!names.includes(name)) {
  console.error(`Unknown command: ${name}. Run "mini help" to list commands.`);
  process.exitCode = 1;
} else {
  try {
    console.log((await load(name)).run(args));
  } catch (error) {
    console.error(`${name}: ${error.message}`);
    process.exitCode = 1;
  }
}
