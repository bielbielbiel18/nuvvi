"""Freeze the transitive application/test dependency graph, excluding authoring tools."""
from importlib.metadata import distribution
from pathlib import Path
from packaging.requirements import Requirement
root=Path(__file__).resolve().parents[1]
seen={}
def visit(name):
    d=distribution(name)
    key=d.metadata['Name'].lower().replace('_','-')
    if key in seen:return
    seen[key]=d.version
    for dep in d.requires or []:
        requirement=Requirement(dep)
        if not requirement.marker or requirement.marker.evaluate():visit(requirement.name)
for line in (root/'backend/requirements.txt').read_text().splitlines():
    if line.strip() and not line.startswith('#'):visit(Requirement(line).name)
# Colorama is Windows-only but harmless on other supported systems.
(root/'backend/requirements.lock').write_text('\n'.join(f'{k}=={v}' for k,v in sorted(seen.items()))+'\n')
