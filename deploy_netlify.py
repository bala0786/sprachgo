"""
Deploy SprachGo to Netlify using the Netlify API directly.
No Node.js required — pure Python + requests.

Usage:
  python deploy_netlify.py

You will need:
  - A Netlify Personal Access Token (from https://app.netlify.com/user/applications#personal-access-tokens)
  - pip install requests (if not already installed)
"""

import os
import sys
import json
import hashlib
import zipfile
import io
import requests
from pathlib import Path

# ── CONFIG ──────────────────────────────────────────────────────────────────
DEPLOY_DIR = Path(".")   # deploy current folder
SITE_NAME  = "sprachdb"   # your chosen subdomain (changes if taken)

# Files/folders to EXCLUDE from deploy
EXCLUDE = {
    ".git", "__pycache__", ".env", "node_modules",
    "serve.py", "deploy_netlify.py",
    "aspekte_raw.txt", "arwen_raw.txt",
    "extracted_pdf_words.json",
    "arwen-schnack-deutsch-intensiv-wortschatz-b2-2020_compress.pdf",
    "aspekte-neu-b2-lb-kapitelwortschatz (1).pdf",
}

# File extensions to include
INCLUDE_EXTS = {".html", ".css", ".js", ".json", ".toml", ".txt", ".ico", ".png", ".svg", ".webp"}
# ────────────────────────────────────────────────────────────────────────────


def get_token():
    token = os.environ.get("NETLIFY_TOKEN", "").strip()
    if not token:
        print("\n" + "="*60)
        print("  Netlify Deployment Setup")
        print("="*60)
        print("\nYou need a Netlify Personal Access Token.")
        print("Steps to get one:")
        print("  1. Go to: https://app.netlify.com/user/applications")
        print("  2. Click 'New access token'")
        print("  3. Give it a name (e.g. 'sprachgo-deploy')")
        print("  4. Copy the token and paste it below\n")
        token = input("Paste your Netlify token here: ").strip()
    return token


def collect_files(base_dir):
    """Collect all deployable files and compute their SHA1 digests."""
    files = {}
    for path in Path(base_dir).rglob("*"):
        if path.is_dir():
            continue
        # Skip excluded names
        parts = set(path.parts)
        if parts & EXCLUDE or path.name in EXCLUDE:
            continue
        if path.suffix.lower() not in INCLUDE_EXTS:
            continue
        rel = path.relative_to(base_dir).as_posix()
        content = path.read_bytes()
        sha1 = hashlib.sha1(content).hexdigest()
        files[rel] = {"path": path, "sha1": sha1, "content": content}
    return files


def create_or_get_site(session, site_name):
    """Create a new site or retrieve existing one by name."""
    # Check existing sites
    r = session.get("https://api.netlify.com/api/v1/sites?per_page=100")
    r.raise_for_status()
    sites = r.json()
    for site in sites:
        if site.get("name") == site_name:
            print(f"  Found existing site: {site['ssl_url']}")
            return site["id"], site["ssl_url"]

    # Create new site
    print(f"  Creating new site '{site_name}'...")
    r = session.post("https://api.netlify.com/api/v1/sites", json={"name": site_name})
    if r.status_code == 422:
        # Name taken — use auto-generated name
        print(f"  Name '{site_name}' taken, using auto-generated name...")
        r = session.post("https://api.netlify.com/api/v1/sites", json={})
    r.raise_for_status()
    site = r.json()
    print(f"  Created: {site['ssl_url']}")
    return site["id"], site["ssl_url"]


def deploy(token):
    session = requests.Session()
    session.headers.update({
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    })

    print("\n[1/4] Collecting files...")
    files = collect_files(DEPLOY_DIR)
    print(f"      {len(files)} files found")

    print("\n[2/4] Finding or creating Netlify site...")
    site_id, site_url = create_or_get_site(session, SITE_NAME)

    print("\n[3/4] Creating deploy (sending file manifest)...")
    file_digests = {f"/{rel}": meta["sha1"] for rel, meta in files.items()}
    r = session.post(
        f"https://api.netlify.com/api/v1/sites/{site_id}/deploys",
        json={"files": file_digests, "async": False}
    )
    r.raise_for_status()
    deploy_data = r.json()
    deploy_id = deploy_data["id"]
    required = set(deploy_data.get("required", []))
    print(f"      Deploy ID: {deploy_id}")
    print(f"      Files to upload: {len(required)}")

    print("\n[4/4] Uploading files...")
    uploaded = 0
    for rel, meta in files.items():
        sha1 = meta["sha1"]
        if sha1 not in required:
            continue  # already on CDN
        content = meta["content"]
        ext = Path(rel).suffix.lower()
        mime_map = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "application/javascript",
            ".json": "application/json",
            ".ico": "image/x-icon",
            ".png": "image/png",
            ".svg": "image/svg+xml",
            ".webp": "image/webp",
            ".toml": "text/plain",
            ".txt": "text/plain",
        }
        mime = mime_map.get(ext, "application/octet-stream")
        upload_r = session.put(
            f"https://api.netlify.com/api/v1/deploys/{deploy_id}/files/{rel}",
            data=content,
            headers={"Content-Type": mime}
        )
        upload_r.raise_for_status()
        uploaded += 1
        print(f"      [{uploaded}/{len(required)}] {rel} ({len(content)//1024}KB)")

    print("\n" + "="*60)
    print("  DEPLOYMENT COMPLETE!")
    print("="*60)
    print(f"\n  Your site is live at:")
    print(f"  {site_url}")
    print(f"\n  Admin panel: https://app.netlify.com/sites/{SITE_NAME}")
    print("\n  To redeploy after changes, just run this script again.\n")


def main():
    print("="*60)
    print("  SprachGo -> Netlify Deployer")
    print("="*60)

    # Check requests is available
    try:
        import requests
    except ImportError:
        print("\n[!] Installing 'requests' library...")
        os.system(f"{sys.executable} -m pip install requests -q")
        import requests

    token = get_token()
    if not token:
        print("[ERROR] No token provided. Exiting.")
        sys.exit(1)

    try:
        deploy(token)
    except requests.HTTPError as e:
        print(f"\n[ERROR] API error: {e.response.status_code} - {e.response.text}")
        sys.exit(1)


if __name__ == "__main__":
    main()
