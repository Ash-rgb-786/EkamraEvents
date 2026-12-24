from pathlib import Path
import xml.etree.ElementTree as ET
base = 'https://ekamraevents.in/'
directory = Path(__file__).resolve().parent
ns = 'http://www.sitemaps.org/schemas/sitemap/0.9'
ET.register_namespace('', ns)
root = ET.Element('{%s}urlset' % ns)
for page in sorted(directory.glob('*.html')):
    if page.name.startswith('_'):
        continue
    node = ET.SubElement(root, '{%s}url' % ns)
    ET.SubElement(node, '{%s}loc' % ns).text = base + ('' if page.name == 'index.html' else page.name)
ET.indent(root, space='  ')
ET.ElementTree(root).write(directory / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
