"""Run before putting a new version online:  python3 tools/release.py
Gives the game a new version number, so that browsers do not keep playing an old, saved copy."""
import os, re, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
v = str(int(subprocess.check_output(['git', '-C', R, 'rev-list', '--count', 'HEAD'])) + 1)
p = os.path.join(R, 'index.html'); s = open(p, encoding='utf8').read()
s, n = re.subn(r"window\.VER='\d*'", "window.VER='%s'" % v, s); assert n == 1
s, n = re.subn(r'(src="(?:lib/engine|game)\.js)(?:\?v=\d+)?"', r'\1?v=%s"' % v, s); assert n == 2, n
open(p, 'w', encoding='utf8').write(s); open(os.path.join(R, 'version.txt'), 'w').write(v + '\n'); print('version', v)
