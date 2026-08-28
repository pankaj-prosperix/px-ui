import os, re, sys

DEMO_DIR = "apps/docs/src/components"
OUT = ".design-sync/previews"
PKG = "@px-ui/core"
# forms/ai are merged into window.PxUi via cfg.extraEntries; the preview
# compiler only redirects the main pkg specifier, so point them all at it.
REMAP = {"@px-ui/forms": PKG, "@px-ui/ai": PKG}

os.makedirs(OUT, exist_ok=True)
demos = [d for d in sorted(os.listdir(DEMO_DIR)) if re.search(r"-demos?\.tsx$", d)]
groups = {}
for g in os.listdir("ds-bundle/components"):
    for c in os.listdir(f"ds-bundle/components/{g}"):
        groups[c] = g

kebab = lambda n: re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", n).lower()
pascal = lambda s: "".join(p[:1].upper() + p[1:] for p in s.split("-") if p)

SKIP = set(sys.argv[1:])
claimed = {}
for c in sorted(groups, key=lambda c: -len(kebab(c))):
    for d in demos:
        if d not in claimed and d.startswith(kebab(c) + "-"):
            claimed[d] = c
by_comp = {}
for d, c in claimed.items():
    by_comp.setdefault(c, []).append(d)

IMPORT_RE = re.compile(
    r'^import\s+(?:(\*\s+as\s+[A-Za-z0-9_]+|\{[^}]*\}|[A-Za-z0-9_]+)\s+from\s+)?["\']([^"\']+)["\'];?[ \t]*$',
    re.M)
TOPDECL_RE = re.compile(r"^(?:const|let|var|function|class)\s+([A-Za-z0-9_]+)", re.M)

written = []
for comp, files in sorted(by_comp.items()):
    if comp in SKIP:
        continue
    named, namespaces, defaults = {}, {}, {}
    bodies, cells, taken = [], [], set()
    for f in sorted(files):
        src = open(os.path.join(DEMO_DIR, f)).read()
        def take(m):
            clause, mod = m.group(1), REMAP.get(m.group(2), m.group(2))
            if clause is None or mod.startswith("."):
                return ""          # side-effect or unresolvable local helper
            if clause.startswith("*"):
                namespaces[clause.split()[-1]] = mod
            elif clause.startswith("{"):
                for n in clause.strip("{}").split(","):
                    n = n.strip()
                    if n and not n.startswith("type "):
                        named.setdefault(mod, set()).add(n)
            else:
                defaults[clause] = mod
            return ""
        body = IMPORT_RE.sub(take, src).strip()
        m = re.search(r"export\s+(?:default\s+)?(?:function|const)\s+([A-Za-z0-9_]+)", body)
        if not m:
            continue
        fn = m.group(1)
        body = re.sub(r"export\s+(?:default\s+)?(function|const)\s+" + re.escape(fn),
                      r"\1 " + fn, body, count=1)
        # rename top-level declarations that collide with an earlier demo's
        suffix = str(len(bodies))
        for name in set(TOPDECL_RE.findall(body)):
            if name in taken:
                body = re.sub(r"\b" + re.escape(name) + r"\b", name + "_" + suffix, body)
                if name == fn:
                    fn = fn + "_" + suffix
                taken.add(name + "_" + suffix)
            else:
                taken.add(name)
        cell = pascal(re.sub(r"-demos?$", "", re.sub(r"^" + re.escape(kebab(comp)) + r"-", "", f[:-4]))) or "Default"
        bodies.append(body)
        cells.append((cell, fn))
    if not cells:
        continue
    head = [f'import * as {a} from "{m}";' for a, m in sorted(namespaces.items())]
    head += [f'import {a} from "{m}";' for a, m in sorted(defaults.items())]
    head += [f'import {{ {", ".join(sorted(v))} }} from "{k}";' for k, v in sorted(named.items())]
    out = "\n".join(head) + "\n\n" + "\n\n".join(bodies) + "\n\n" + \
          "\n".join(f"export const {c} = {f};" for c, f in cells) + "\n"
    open(os.path.join(OUT, comp + ".tsx"), "w").write(out)
    written.append(comp)
print(f"generated {len(written)}: {', '.join(written)}")
