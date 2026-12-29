// Home page: runs the AI workspace.
import { add, isPaused } from './loop.js';
import { start } from './studio.js';

const box = document.querySelector('.ws');
add(box, start(box, isPaused));
