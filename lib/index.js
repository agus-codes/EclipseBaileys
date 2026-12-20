import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
// Based on PouCode (https://t.me/pouchinfo) / Baileys. See LICENSE.
console.log(chalk.cyan(String.raw`
 ___ ___ _    ___ ___  ___ ___ 
| __/ __| |  |_ _| _ \/ __| __|
| _| (__| |__ | ||  _/\__ \ _| 
|___\___|____|___|_|  |___/___|
`));
console.log(chalk.cyan("Modified by Eclipse — a Baileys-based WhatsApp Web library\n"));
console.log(chalk.gray("Stay updated with the latest Eclipse news:"));
console.log(chalk.cyan("https://t.me/eclipseinfoch\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
