// node helaian.js -> out/helaian.jpg: satu gambar pada setiap kapsyen, untuk semakan
const fs = require('fs'), { execFileSync } = require('child_process'), src = ['rig', 'timing', 'kit', 'watak', 'alat', 'scenes'].map(x => fs.readFileSync(__dirname + `/${x}.js`, 'utf8')).join('\n');
const T_ = new Function(src + '; return FIT.flatMap((x, i) => HITS[i].map(k => STARTS[i] + x.words[k][0] + .3));')();
const dir = '/tmp/helaian'; fs.rmSync(dir, { recursive: true, force: true });
execFileSync('node', [__dirname + '/render.js', 'stills', dir, '0', ...T_.map(x => x.toFixed(2))], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', dir + '/f%03d.png', '-vf', 'scale=300:-1,tile=8x4:padding=6', __dirname + '/out/helaian%d.jpg'], { stdio: 'inherit' });
