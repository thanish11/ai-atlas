"""Build feed.json: newest arXiv papers per atlas domain plus Hugging Face trending papers.

Runs daily in GitHub Actions. Standard library only. Keeps the previous feed for any
source that fails, so one bad request never blanks the site.
"""
import json, time, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "feed.json"
UA = {"User-Agent": "ai-atlas-feed/1.0 (https://github.com/thanish11/ai-atlas)"}
PER_DOMAIN = 8

# domain id -> (label, arXiv search_query)
QUERIES = {
    "llm":   ("LLMs & training",        'cat:cs.CL AND (abs:"large language model" OR abs:"language models")'),
    "train": ("Alignment & fine-tuning", 'abs:"preference optimization" OR abs:RLHF OR abs:"reinforcement learning from" OR abs:"instruction tuning"'),
    "inf":   ("Inference & serving",     'abs:"LLM inference" OR abs:"speculative decoding" OR abs:"KV cache" OR abs:"LLM quantization" OR abs:"LLM serving"'),
    "rag":   ("Retrieval & RAG",         'abs:"retrieval-augmented" OR abs:"retrieval augmented"'),
    "agent": ("Agents",                  'abs:"LLM agent" OR abs:"language agent" OR abs:"agentic"'),
    "opt":   ("Optimisation",            'cat:cs.LG AND (abs:optimizer OR abs:"stochastic gradient" OR abs:"learning rate")'),
    "gen":   ("Generative & multimodal", 'cat:cs.CV AND (abs:diffusion OR abs:"flow matching" OR abs:"vision-language")'),
    "rl":    ("Reinforcement learning",  'cat:cs.LG AND abs:"reinforcement learning"'),
    "ml":    ("Classical ML & stats",    'cat:stat.ML'),
    "edge":  ("Edge AI",                 'abs:TinyML OR abs:"on-device" OR abs:"edge devices" OR abs:"microcontroller"'),
    "sys":   ("Distributed systems",     'cat:cs.DC'),
    "dsa":   ("Algorithms",              'cat:cs.DS'),
}
ATOM = {"a": "http://www.w3.org/2005/Atom"}


def get(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def arxiv(query):
    params = urllib.parse.urlencode({"search_query": query, "sortBy": "submittedDate",
                                     "sortOrder": "descending", "max_results": PER_DOMAIN})
    root = ET.fromstring(get("https://export.arxiv.org/api/query?" + params))
    items = []
    for e in root.findall("a:entry", ATOM):
        abs_url = e.findtext("a:id", "", ATOM).strip()
        aid = abs_url.rsplit("/abs/", 1)[-1]
        aid = aid.split("v")[0] if "v" in aid[-4:] else aid
        authors = [a.findtext("a:name", "", ATOM) for a in e.findall("a:author", ATOM)]
        items.append({
            "title": " ".join(e.findtext("a:title", "", ATOM).split()),
            "authors": authors[0] + (" et al." if len(authors) > 1 else "") if authors else "",
            "date": e.findtext("a:published", "", ATOM)[:10],
            "url": "https://arxiv.org/abs/" + aid,
            "summary": " ".join(e.findtext("a:summary", "", ATOM).split())[:280],
        })
    return items


def hf_trending():
    data = json.loads(get("https://huggingface.co/api/daily_papers"))
    items = []
    for d in data:
        p = d.get("paper") or {}
        pid = p.get("id")
        if not pid:
            continue
        names = [a.get("name", "") for a in p.get("authors") or [] if isinstance(a, dict)]
        items.append({
            "title": " ".join((p.get("title") or d.get("title") or "").split()),
            "authors": (names[0] + (" et al." if len(names) > 1 else "")) if names else "",
            "date": (p.get("publishedAt") or d.get("publishedAt") or "")[:10],
            "url": "https://arxiv.org/abs/" + pid,
            "hf": "https://huggingface.co/papers/" + pid,
            "upvotes": p.get("upvotes", 0),
            "summary": " ".join((p.get("summary") or "").split())[:280],
        })
    items.sort(key=lambda x: -x["upvotes"])
    return items[:12]


def main():
    old = {}
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text())
        except Exception:
            old = {}
    feed = {"updated": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"), "domains": {}, "trending": []}
    try:
        feed["trending"] = hf_trending()
    except Exception as ex:
        print("trending failed:", ex)
        feed["trending"] = old.get("trending", [])
    for dom, (label, q) in QUERIES.items():
        try:
            items = arxiv(q)
        except Exception as ex:
            print(dom, "failed:", ex)
            items = (old.get("domains", {}).get(dom) or {}).get("items", [])
        feed["domains"][dom] = {"label": label, "items": items}
        time.sleep(3.5)  # arXiv asks for at least 3 s between calls
    OUT.write_text(json.dumps(feed, ensure_ascii=False, indent=1))
    print("wrote", OUT, sum(len(v["items"]) for v in feed["domains"].values()), "arXiv items,", len(feed["trending"]), "trending")


if __name__ == "__main__":
    main()
