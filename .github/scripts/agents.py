"""Site agents: offers, links, site integrity and Search Console. Writes agent-report.md."""
import datetime as dt, glob, json, os, re, sys, urllib.request, urllib.error
import xml.etree.ElementTree as ET

SITE = "https://myreferralcode.com/"
TODAY = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date()
STALE_DAYS, WARN_DAYS = 14, 10
read = lambda f: open(f, encoding="utf-8").read()
PAGES = sorted(glob.glob("*-referral-*.html"))

def offers():
    out, files = [], PAGES + ["index.html", "assets/js/app.js"]
    pat = r"(?:valid\s*(?:till|until)|validUntil:\s*['\"])\s*(\w{3,9} \d{1,2}, \d{4}|\d{4}-\d\d-\d\d)"
    for f in files:
        for raw in set(re.findall(pat, read(f), re.I)):
            for fmt in ("%b %d, %Y", "%B %d, %Y", "%Y-%m-%d"):
                try:
                    left = (dt.datetime.strptime(raw, fmt).date() - TODAY).days
                except ValueError:
                    continue
                if left <= WARN_DAYS:
                    out.append(f"{f}: offer {'EXPIRED' if left < 0 else f'ends in {left} days'} ({raw})")
                break
    old = [d for d in re.findall(r"lastVerified:\s*'([\d-]+)'", read("assets/js/app.js"))
           if (TODAY - dt.date.fromisoformat(d)).days > STALE_DAYS]
    if old:
        out.append(f"{len(old)} offers not verified for over {STALE_DAYS} days (oldest {min(old)})")
    return out

def links():
    out, urls = [], {}
    for f in PAGES:
        for tag in re.findall(r"<a\b[^>]*>", read(f)):
            m = re.search(r'href="(https?://[^"]+)"', tag)
            if m and "sponsored" in tag:
                urls.setdefault(m[1], f)
    for u, f in urls.items():
        if u in ("https://groww.in/", "https://www.timezonegames.com/en-in/fun-app/"):
            out.append(f"{f}: {u} is a general page, not a referral link")
        if "--offline" in sys.argv:
            continue
        try:
            urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20)
        except urllib.error.HTTPError as e:
            out.append(f"{f}: {'BROKEN' if e.code in (404, 410) else 'could not check'} {u} (HTTP {e.code})")
        except Exception as e:
            out.append(f"{f}: could not check {u} ({type(e).__name__})")
    return out

def integrity():
    out = []
    listed = {n: read(n) for n in ("sitemap.xml", "llms.txt", "feed.xml", "index.html", "README.md")}
    for f in PAGES:
        s = read(f)
        out += [f"{f}: missing from {n}" for n, body in listed.items() if f not in body]
        if 'class="disclosure"' not in s:
            out.append(f"{f}: no disclosure")
        for block in re.findall(r'ld\+json">(.*?)</script>', s, re.S):
            try:
                json.loads(block)
            except ValueError:
                out.append(f"{f}: invalid JSON-LD")
    return out

def search_console():
    raw = os.environ.get("GSC_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw:
        return ["Skipped: GSC_SERVICE_ACCOUNT_JSON secret is not set"]
    from google.oauth2 import service_account
    from googleapiclient.discovery import build
    creds = service_account.Credentials.from_service_account_info(
        json.loads(raw), scopes=["https://www.googleapis.com/auth/webmasters.readonly"])
    api = build("searchconsole", "v1", credentials=creds, cache_discovery=False)
    mine = [s["siteUrl"] for s in api.sites().list().execute().get("siteEntry", [])]
    prop = next((p for p in (SITE, "sc-domain:myreferralcode.com") if p in mine), None)
    if not prop:
        return ["Service account has no access to the property: add it as a user in Search Console"]
    out = []
    for loc in ET.parse("sitemap.xml").iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
        r = api.urlInspection().index().inspect(
            body={"inspectionUrl": loc.text.strip(), "siteUrl": prop}).execute()
        st = r["inspectionResult"]["indexStatusResult"]
        if st.get("verdict") != "PASS":
            out.append(f"Not indexed: {loc.text.strip()} ({st.get('coverageState')})")
    body = {"startDate": str(TODAY - dt.timedelta(31)), "endDate": str(TODAY - dt.timedelta(3)),
            "dimensions": ["page", "query"], "rowLimit": 1000}
    rows = api.searchanalytics().query(siteUrl=prop, body=body).execute().get("rows", [])
    near = sorted((r for r in rows if 5 <= r["position"] <= 20), key=lambda r: -r["impressions"])
    out += [f"Improve next: {r['keys'][0]} for \"{r['keys'][1]}\" (position {r['position']:.1f}, "
            f"{r['impressions']} impressions, {r['clicks']} clicks)" for r in near[:10]]
    return out

report, failed = [f"# Site report {TODAY}"], False
for title, agent in (("Offers", offers), ("Links", links), ("Site integrity", integrity), ("Search Console", search_console)):
    try:
        items = agent()
    except Exception as e:
        items, failed = [f"Agent failed: {type(e).__name__}: {e}"], True
    report += [f"\n## {title}"] + ([f"- {i}" for i in items] or ["- No issues found"])
text = "\n".join(report) + "\n"
open("agent-report.md", "w", encoding="utf-8").write(text)
print(text)
sys.exit(1 if failed else 0)
