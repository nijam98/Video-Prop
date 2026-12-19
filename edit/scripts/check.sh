#!/bin/bash
# usage: check.sh <project dir>
cd "$1" && timeout 900 npx --prefix /tmp/claude-0/s/703554415033/scratchpad/hf hyperframes check --json >/dev/null 2>&1
f=$(ls -t .hyperframes/artifacts/checks/ | head -1)
python3 -I -c "
import json
d=json.load(open('.hyperframes/artifacts/checks/$f'))
seen=set()
def walk(o):
    if isinstance(o,dict):
        if 'code' in o and 'severity' in o:
            if o['severity']=='info': return
            k=(o['code'],(o.get('message') or '')[:100])
            if k in seen: return
            seen.add(k); print('  ',o['severity'].upper(), o['code'], '|', (o.get('message') or '')[:230].replace('\n',' '), '| t=',o.get('time'), o.get('selector')); return
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(d); print('   ok=',d['ok'])
"
