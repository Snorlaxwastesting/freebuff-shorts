import base64, os
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# root = chat root (parent of files/)
files = os.path.join(root, 'files')
build = os.path.join(files, 'build')
if not os.path.isdir(build):
    build = os.path.join(root, 'build')
font = os.path.join(root, 'files', 'tools', 'assets', 'ps2p.ttf')
if not os.path.exists(font):
    font = '/tmp/ps2p.ttf'
pa = open(os.path.join(build, 'pA.html')).read()
b64 = base64.b64encode(open(font, 'rb').read()).decode()
pa = pa.replace('__FONT_B64__', 'data:font/ttf;base64,' + b64)
js = ''.join(open(os.path.join(build, f'p{x}.js')).read() + '\n' for x in 'BCDE')
html = pa + js + '</script>\n</body>\n</html>\n'
out = os.path.join(files, 'light.html')
open(out, 'w').write(html)
m = html.split('<script type="module">')[1].split('</script>')[0]
open('/tmp/light_mod.mjs', 'w').write(m)
print('html bytes', len(html), 'module lines', m.count('\n'))
print('wrote', out)
