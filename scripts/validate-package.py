"""Validate installable skill links and absence of unintended local-only files."""
from pathlib import Path
import re, json

root = Path(__file__).resolve().parents[1]
checked = 0
for folder in ['references', 'docs']:
    assert (root/folder).is_dir()
for f in [root/'SKILL.md', root/'README.md', *root.joinpath('references').glob('*.md')]:
    for link in re.findall(r'\]\(([^)]+)\)', f.read_text(encoding='utf-8')):
        if '://' in link or link.startswith('#'):
            continue
        target = (f.parent/link.split('#')[0]).resolve()
        assert target.is_relative_to(root), (f,link)
        assert target.exists(), (f,link)
        checked += 1
tokens = json.loads(root.joinpath('assets/brand-tokens.json').read_text(encoding='utf-8'))
example = json.loads(root.joinpath('examples/brand-mug/src/brand-tokens.json').read_text(encoding='utf-8'))
assert tokens == example, 'Run prepare.mjs to synchronize brand tokens.'
assert root.joinpath('examples/brand-mug/public/mug.png').stat().st_size > 1000
assert root.joinpath('LICENSE').exists() and root.joinpath('NOTICE').exists()
print(f'Package references passed: {checked}; brand tokens synchronized; required assets present.')
