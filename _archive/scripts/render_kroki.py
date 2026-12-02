import sys
import os
import urllib.request

def render_puml(puml_file, out_svg_file=None, out_png_file=None):
    with open(puml_file, 'r', encoding='utf-8') as f:
        content = f.read()

    # User-agent is required for Kroki
    headers = {'Content-Type': 'text/plain; charset=utf-8', 'User-Agent': 'Mozilla/5.0'}

    if out_svg_file:
        url = 'https://kroki.io/plantuml/svg'
        req = urllib.request.Request(url, data=content.encode('utf-8'), headers=headers)
        try:
            with urllib.request.urlopen(req) as resp:
                svg_bytes = resp.read()
            os.makedirs(os.path.dirname(os.path.abspath(out_svg_file)), exist_ok=True)
            with open(out_svg_file, 'wb') as f:
                f.write(svg_bytes)
            print(f"Rendered SVG: {out_svg_file} ({len(svg_bytes)} bytes)")
        except urllib.error.HTTPError as e:
            print("HTTP Error:", e.code, e.read().decode('utf-8', errors='replace'))
            raise

    if out_png_file:
        url = 'https://kroki.io/plantuml/png'
        req = urllib.request.Request(url, data=content.encode('utf-8'), headers=headers)
        with urllib.request.urlopen(req) as resp:
            png_bytes = resp.read()
        os.makedirs(os.path.dirname(os.path.abspath(out_png_file)), exist_ok=True)
        with open(out_png_file, 'wb') as f:
            f.write(png_bytes)
        print(f"Rendered PNG: {out_png_file} ({len(png_bytes)} bytes)")

if __name__ == '__main__':
    if len(sys.argv) > 1:
        puml_path = sys.argv[1]
        svg_path = sys.argv[2] if len(sys.argv) > 2 else None
        png_path = sys.argv[3] if len(sys.argv) > 3 else None
        render_puml(puml_path, svg_path, png_path)
