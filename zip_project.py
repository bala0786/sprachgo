import zipfile
from pathlib import Path

# Config
ZIP_NAME = "sprachdb.zip"
EXCLUDE_NAMES = {
    ".git", "__pycache__", ".env", "node_modules",
    "serve.py", "deploy_netlify.py", "zip_project.py",
    "aspekte_raw.txt", "arwen_raw.txt", "extracted_pdf_words.json",
    "arwen-schnack-deutsch-intensiv-wortschatz-b2-2020_compress.pdf",
    "aspekte-neu-b2-lb-kapitelwortschatz (1).pdf", "data.json.bak",
    "sanitize_data.py", "sanitize_data_v2.py", "sanitize_data_v3.py", "sanitize_data_v4.py",
    ZIP_NAME
}
INCLUDE_EXTS = {".html", ".css", ".js", ".json", ".toml", ".txt", ".ico", ".png", ".svg", ".webp"}

def main():
    base_dir = Path(".")
    print(f"Packaging files into {ZIP_NAME}...")
    
    count = 0
    with zipfile.ZipFile(ZIP_NAME, "w", zipfile.ZIP_DEFLATED) as zip_file:
        for path in base_dir.rglob("*"):
            if path.is_dir():
                continue
            # Skip excluded files/directories
            parts = set(path.parts)
            if parts & EXCLUDE_NAMES or path.name in EXCLUDE_NAMES:
                continue
            if path.suffix.lower() not in INCLUDE_EXTS:
                continue
                
            rel_path = path.relative_to(base_dir)
            zip_file.write(path, rel_path)
            print(f"  Added: {rel_path}")
            count += 1
            
    print(f"\nSuccessfully packaged {count} files into '{ZIP_NAME}'!")

if __name__ == "__main__":
    main()
