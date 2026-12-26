"""Automated sitemap submission (Google Search Console API) & IndexNow ping.

Runs automatically via GitHub Actions on every push to main and daily around 9:00 AM IST.
"""
import json
import os
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEXNOW_KEY = "7f3b9a2e4c1d8f6a0b5e9c3d7a2f1e4b"
SCHEME = "https://"


def get_domain() -> str:
    return (ROOT / "CNAME").read_text(encoding="utf-8").strip()


def get_sitemap_urls() -> list[str]:
    tree = ET.parse(ROOT / "sitemap.xml")
    ns = {"sm": "http://" + "www.sitemaps.org/schemas/sitemap/0.9"}
    return [loc.text.strip() for loc in tree.findall(".//sm:loc", ns) if loc.text]


def ping_indexnow(domain: str, urls: list[str]) -> None:
    payload = {
        "host": domain,
        "key": INDEXNOW_KEY,
        "keyLocation": f"{SCHEME}{domain}/{INDEXNOW_KEY}.txt",
        "urlList": urls,
    }
    endpoint = SCHEME + "api.indexnow.org/indexnow"
    req = urllib.request.Request(
        endpoint,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print(f"[IndexNow] Submitted {len(urls)} URLs -> HTTP {resp.status}")
    except Exception as exc:
        print(f"[IndexNow] Warning: {exc}")


def submit_gsc_sitemap(domain: str) -> None:
    raw_creds = os.environ.get("GSC_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw_creds:
        print("[GSC API] Skipping: GSC_SERVICE_ACCOUNT_JSON secret not configured yet.")
        return

    from google.oauth2 import service_account
    from googleapiclient.discovery import build

    info = json.loads(raw_creds)
    scope = SCHEME + "www.googleapis.com/auth/webmasters"
    creds = service_account.Credentials.from_service_account_info(info, scopes=[scope])
    service = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
    sitemap_url = f"{SCHEME}{domain}/sitemap.xml"

    # Supports both URL-prefix property (https://domain/) and domain property (sc-domain:domain)
    for site_url in (f"{SCHEME}{domain}/", f"sc-domain:{domain}"):
        try:
            service.sitemaps().submit(siteUrl=site_url, feedpath=sitemap_url).execute()
            print(f"[GSC API] Submitted {sitemap_url} for property {site_url}")
            return
        except Exception as exc:
            print(f"[GSC API] Could not submit to {site_url}: {exc}")


if __name__ == "__main__":
    domain = get_domain()
    urls = get_sitemap_urls()
    print(f"Found {len(urls)} URLs in sitemap.xml for {domain}")
    ping_indexnow(domain, urls)
    submit_gsc_sitemap(domain)
