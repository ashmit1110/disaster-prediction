import zipfile
import xml.etree.ElementTree as ET
import os

def extract_text(docx_path):
    try:
        if not os.path.exists(docx_path):
            return f"File {docx_path} not found."
            
        with zipfile.ZipFile(docx_path, 'r') as zip_ref:
            if 'word/document.xml' not in zip_ref.namelist():
                return f"word/document.xml not in {docx_path}"
                
            xml_content = zip_ref.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            
            # Namespace for docx xml
            ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            
            paragraphs = []
            for p in tree.findall('.//w:p', ns):
                texts = []
                for t in p.findall('.//w:t', ns):
                    if t.text:
                        texts.append(t.text)
                if texts:
                    paragraphs.append("".join(texts))
                else:
                    # Handle empty paragraphs as newlines
                    paragraphs.append("")
            
            return "\n".join(paragraphs)
    except Exception as e:
        return f"Error extracting {docx_path}: {e}"

files = ["DEWARIS_Architecture.docx", "DEWARIS_Roadmap.docx", "DEWARIS_TechSpec.docx"]
base_path = r"c:\disaster"

with open("docs_content.txt", "w", encoding="utf-8") as f:
    for file in files:
        full_path = os.path.join(base_path, file)
        f.write(f"\n--- {file} ---\n")
        f.write(extract_text(full_path))
        f.write("\n" + "="*50 + "\n")

print("Done. Contents written to docs_content.txt")
