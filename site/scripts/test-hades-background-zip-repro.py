#!/usr/bin/env python3
"""Exercise only the production four-pack builder with real tracked input bytes.
No rendering, network, or writes to repository assets."""
import ast
import hashlib
import os
from pathlib import Path
import shutil
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/hades/library/backgrounds"
PACKS = tuple(f"HADES_{name}_3_Ratios_SVG_PNG_JPEG_WEBP_REVIEW.zip"
              for name in ("Threshold", "Quiet_Spaces", "Apertures", "Strata"))
# Load the exact production definitions without unrelated renderer dependencies.
module = ast.parse((ROOT / "scripts/render-hades-library.py").read_text())
names = {"check", "write_background_zip_member", "render_background_packs"}
definitions = [node for node in module.body if isinstance(node, ast.FunctionDef)
               and node.name in names]
assert {node.name for node in definitions} == names
scope = {"zipfile": zipfile}
exec(compile(ast.Module(body=definitions, type_ignores=[]),
             "render-hades-library.py", "exec"), scope)

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

with tempfile.TemporaryDirectory() as tmp:
    temp = Path(tmp)
    members = {}
    for pack in PACKS:
        with zipfile.ZipFile(SOURCE / pack) as z:
            assert len(z.infolist()) == 13 and z.testzip() is None, pack
            names_in_order = z.namelist()
            assert len(set(names_in_order)) == 13, pack
            for info in z.infolist():
                source = SOURCE / info.filename
                assert source.is_file() and source.read_bytes() == z.read(info), (pack, info.filename)
            members[pack] = names_in_order

    results = []
    for build, timestamp in enumerate((946684800, 1700000000)):
        src = temp / str(build) / "source" / "assets"
        mirror = temp / str(build) / "mirror" / "assets"
        src.mkdir(parents=True)
        mirror.mkdir(parents=True)
        for name in set(n for group in members.values() for n in group):
            target = src.parent / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(SOURCE / name, target)
            os.utime(target, (timestamp, timestamp))
            assert target.read_bytes() == (SOURCE / name).read_bytes()
        scope["render_background_packs"](src, mirror)
        hashes = {}
        for pack, expected in members.items():
            output = src.parent / pack
            assert output.read_bytes() == (mirror.parent / pack).read_bytes(), pack
            with zipfile.ZipFile(output) as z:
                assert z.namelist() == expected and len(z.infolist()) == 13
                assert z.testzip() is None
                with zipfile.ZipFile(SOURCE / pack) as original:
                    for info, old in zip(z.infolist(), original.infolist()):
                        source = src.parent / info.filename
                        assert info.date_time == (1980, 1, 1, 0, 0, 0)
                        assert info.compress_type == zipfile.ZIP_DEFLATED
                        assert info.external_attr >> 16 == source.stat().st_mode
                        assert info.external_attr == old.external_attr, (pack, info.filename, "permissions")
                        assert z.read(info) == source.read_bytes()
            hashes[pack] = digest(output)
        results.append(hashes)
    assert results[0] == results[1], results
    for pack, sha in results[0].items():
        print(f"ZIP REPRO PASS {pack} 13 members CRC and permissions OK mirror equal SHA-256={sha}")
