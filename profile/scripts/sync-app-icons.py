#!/usr/bin/env python3
"""Refresh the five app icons from their Android launcher XML resources.

The generated SVGs are committed so GitHub Pages builds work offline.
Run from any directory with Python 3 and a network connection.
"""
import base64
from pathlib import Path
from urllib.request import urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "public" / "app-icons"
APPS = {
    "shevery": "manager",
    "chronics": "app",
    "Obtainmond": "app",
    "folio-reader": "app",
    "BLE-Droid": "app",
}
def fetch(repo, module, path):
    url = f"https://raw.githubusercontent.com/HmnDev-Tech/{repo}/HEAD/{module}/src/main/res/{path}"
    with urlopen(url, timeout=25) as response:
        return response.read()

def xml(data):
    return ET.fromstring(data.decode().replace("android:", "").replace("aapt:", ""))

def color(value):
    return "#" + value[3:] + value[1:3] if len(value) == 9 else value

def icon(repo, module):
    adaptive = xml(fetch(repo, module, "mipmap-anydpi-v26/ic_launcher.xml"))
    body = ""
    for layer in adaptive[:2]:
        ref = layer.get("drawable").removeprefix("@")
        if ref.startswith("mipmap/"):
            name = ref.split("/")[1]
            image = base64.b64encode(fetch(repo, module, f"mipmap-xxxhdpi/{name}.webp")).decode()
            body += f'<image href="data:image/webp;base64,{image}" width="108" height="108"/>'
        elif ref.startswith(("color/", "android:color/")):
            if ref in ("android:color/white", "color/white"):
                fill = "#ffffff"
            else:
                fill = xml(fetch(repo, module, "values/colors.xml")).find(f'color[@name="{ref.split("/")[1]}"]').text
            body += f'<rect width="108" height="108" fill="{color(fill)}"/>'
        else:
            vector = xml(fetch(repo, module, ref + ".xml"))
            body += f'<g transform="scale({108/float(vector.get("viewportWidth"))} {108/float(vector.get("viewportHeight"))})">'
            def children(node):
                nonlocal body
                for item in node:
                    if item.tag == "group":
                        get = item.get
                        px, py = get("pivotX", "0"), get("pivotY", "0")
                        body += f'<g transform="translate({get("translateX","0")} {get("translateY","0")}) translate({px} {py}) rotate({get("rotation","0")}) scale({get("scaleX","1")} {get("scaleY","1")}) translate({-float(px)} {-float(py)})">'
                        children(item)
                        body += "</g>"
                    elif item.tag == "path":
                        attrs = {"d": item.get("pathData")}
                        for key, target in {"fillColor":"fill","strokeColor":"stroke","strokeWidth":"stroke-width","strokeLineCap":"stroke-linecap","strokeLineJoin":"stroke-linejoin"}.items():
                            if item.get(key): attrs[target] = color(item.get(key))
                        for attr in item:
                            gradient = attr[0]
                            uid = "g" + str(len(body))
                            if gradient.tag != "gradient" or gradient.get("type", "linear") != "linear":
                                raise ValueError("Unsupported vector gradient")
                            body += f'<linearGradient id="{uid}" gradientUnits="userSpaceOnUse" x1="{gradient.get("startX")}" y1="{gradient.get("startY")}" x2="{gradient.get("endX")}" y2="{gradient.get("endY")}">'
                            stops = [(c.get("offset"), c.get("color")) for c in gradient]
                            if not stops: stops = [("0", gradient.get("startColor")), ("1", gradient.get("endColor"))]
                            for offset, fill in stops:
                                body += f'<stop offset="{offset}" stop-color="{color(fill)}"/>'
                            body += "</linearGradient>"
                            attrs[attr.get("name").split(":")[-1].replace("Color","")] = f"url(#{uid})"
                        path = ET.Element("path", attrs)
                        body += ET.tostring(path, encoding="unicode")
                    else:
                        raise ValueError(f"Unsupported vector child: {item.tag}")
            children(vector)
            body += "</g>"
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 17 74 74">' + body + "</svg>"

if __name__ == "__main__":
    generated = {name: icon(name, module) for name, module in APPS.items()}
    for name, svg in generated.items():
        ET.fromstring(svg)
    ROOT.mkdir(parents=True, exist_ok=True)
    for name, svg in generated.items():
        (ROOT / f"{name}.svg").write_text(svg)
        print(f"Updated {name}")
