"""Make assets/github-cheat-sheet.pdf from cheat-sheet.html, with the kit's fonts. Usage: python3 make-cheat-sheet.py <kit folder>"""
import subprocess, sys, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
fam = {"source": "Source Serif 4", "jetbrains": "JetBrains Mono", "inter": "Inter"}
css = "".join(f'@font-face{{font-family:"{fam[p.name.split("-")[0]]}";font-weight:200 800;src:url({p.resolve().as_uri()})}}' for p in sorted((Path(sys.argv[1]) / "fonts").glob("*.woff2")) if "italic" not in p.name)
with tempfile.TemporaryDirectory() as t:
    page = Path(t) / "sheet.html"
    page.write_text((HERE / "cheat-sheet.html").read_text().replace("/*FONTS*/", css))
    subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "--headless=new", "--disable-gpu", f"--user-data-dir={t}/profile", "--allow-file-access-from-files", "--no-pdf-header-footer", f"--print-to-pdf={HERE.parent / 'assets/github-cheat-sheet.pdf'}", page.as_uri()], check=True, capture_output=True, timeout=60)
