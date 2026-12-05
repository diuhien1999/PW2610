#!/usr/bin/env bash
set -euo pipefail

RESULTS_FILE=${1:?Usage: publish-proof.sh <playwright-results.json>}
: "${GH_TOKEN:?GH_TOKEN is required}"
: "${REPO:?REPO is required}"
: "${PR_NUMBER:?PR_NUMBER is required}"
: "${HEAD_SHA:?HEAD_SHA is required}"
: "${RUN_ID:?RUN_ID is required}"
: "${RUN_URL:?RUN_URL is required}"

if [[ ! -f "$RESULTS_FILE" ]]; then
  echo "Playwright results file not found: $RESULTS_FILE" >&2
  exit 1
fi

gh auth setup-git

publish_dir=$(mktemp -d)
trap 'rm -rf "$publish_dir"' EXIT

if git ls-remote --exit-code origin refs/heads/pr-proof >/dev/null 2>&1; then
  git clone --single-branch --branch pr-proof "https://github.com/${REPO}.git" "$publish_dir"
else
  git -C "$publish_dir" init --initial-branch=pr-proof
  git -C "$publish_dir" remote add origin "https://github.com/${REPO}.git"
fi

git -C "$publish_dir" config user.name "github-actions[bot]"
git -C "$publish_dir" config user.email "41898282+github-actions[bot]@users.noreply.github.com"

proof_path="proof/${PR_NUMBER}/${RUN_ID}-${HEAD_SHA:0:12}"
proof_dir="${publish_dir}/${proof_path}"
mkdir -p "$proof_dir"

python3 - "$RESULTS_FILE" "$proof_dir" "$proof_path" "$REPO" "$HEAD_SHA" "$RUN_URL" <<'PY'
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

results_file = Path(sys.argv[1]).resolve()
proof_dir = Path(sys.argv[2]).resolve()
proof_path, repo, head_sha, run_url = sys.argv[3:]
artifact_root = results_file.parent.resolve()

with results_file.open(encoding="utf-8") as file:
    report = json.load(file)

proof_dir.mkdir(parents=True, exist_ok=True)
items = []


def safe_path(value):
    path = Path(value)
    if not path.is_absolute():
        path = Path.cwd() / path
    path = path.resolve()
    if not path.is_relative_to(artifact_root) or not path.is_file():
        return None
    return path


def walk(suite, inherited_file=""):
    file_name = suite.get("file", inherited_file)
    for spec in suite.get("specs", []):
        source_file = spec.get("file", file_name)
        for test in spec.get("tests", []):
            for result_index, result in enumerate(test.get("results", [])):
                digest = hashlib.sha1(
                    f"{source_file}:{spec.get('title', '')}:{test.get('title', '')}:{result_index}".encode()
                ).hexdigest()[:10]
                title = test.get("title") or spec.get("title") or source_file
                slug = re.sub(r"[^A-Za-z0-9._-]+", "-", title).strip("-")[:60] or "test"
                stem = f"{slug}-{digest}"
                entry = {"title": title, "file": source_file, "video": None, "trace": None}

                for attachment in result.get("attachments", []):
                    name = attachment.get("name")
                    source = safe_path(attachment.get("path", ""))
                    if name == "video" and source:
                        mp4 = proof_dir / f"{stem}.mp4"
                        gif = proof_dir / f"{stem}.gif"
                        subprocess.run(
                            [
                                "ffmpeg", "-y", "-i", str(source),
                                "-vf", "fps=10,scale=720:-1:flags=lanczos",
                                "-loop", "0", str(gif),
                            ],
                            check=True,
                            stdout=subprocess.DEVNULL,
                            stderr=subprocess.PIPE,
                        )
                        subprocess.run(
                            [
                                "ffmpeg", "-y", "-i", str(source),
                                "-c:v", "libx264", "-pix_fmt", "yuv420p",
                                "-movflags", "+faststart", str(mp4),
                            ],
                            check=True,
                            stdout=subprocess.DEVNULL,
                            stderr=subprocess.PIPE,
                        )
                        entry["video"] = f"{stem}.mp4"
                        entry["gif"] = f"{stem}.gif"
                    elif name == "trace" and source:
                        trace = proof_dir / f"{stem}-trace.zip"
                        trace.write_bytes(source.read_bytes())
                        entry["trace"] = f"{stem}-trace.zip"

                if entry["video"] or entry["trace"]:
                    items.append(entry)

    for child in suite.get("suites", []):
        walk(child, file_name)


for suite in report.get("suites", []):
    walk(suite)

raw_base = f"https://raw.githubusercontent.com/{repo}/pr-proof/{proof_path}"
failed = report.get("stats", {}).get("unexpected", 0) > 0

lines = [
    "<!-- agent-proof -->",
    "## Playwright video proof",
    f"Commit `{head_sha}` · [workflow run]({run_url})",
    "",
]
if failed:
    lines.append("Some proof tests failed; see the linked workflow run for details.")
if not items:
    lines.append("No video or trace attachments were produced.")
else:
    for item in items:
        lines.append(f"### `{item['file']}` — {item['title']}")
        if item.get("gif"):
            lines.extend([f"![{item['title']}]({raw_base}/{quote(item['gif'])})", ""])
        links = []
        if item.get("video"):
            links.append(f"[MP4]({raw_base}/{quote(item['video'])})")
        if item.get("trace"):
            trace_url = f"{raw_base}/{quote(item['trace'])}"
            links.append(
                f"[Trace Viewer](https://trace.playwright.dev/?trace={quote(trace_url, safe='')})"
            )
        lines.append(" · ".join(links))
        lines.append("")

body = "\n".join(lines)
for file in proof_dir.iterdir():
    if file.is_file():
        file.chmod(0o644)

(proof_dir / "comment.md").write_text(body, encoding="utf-8")
PY

git -C "$publish_dir" add "$proof_path"
git -C "$publish_dir" commit -m "Add proof for PR #${PR_NUMBER} run ${RUN_ID}"
git -C "$publish_dir" push origin pr-proof

comment_file="${proof_dir}/comment.md"
comment_id=$(
  gh api --paginate "repos/${REPO}/issues/${PR_NUMBER}/comments" \
    --jq '.[] | select(.body | contains("<!-- agent-proof -->")) | .id' | tail -n 1
)

if [[ -n "$comment_id" ]]; then
  jq -n --rawfile body "$comment_file" '{body: $body}' |
    gh api --method PATCH "repos/${REPO}/issues/comments/${comment_id}" --input - >/dev/null
else
  jq -n --rawfile body "$comment_file" '{body: $body}' |
    gh api --method POST "repos/${REPO}/issues/${PR_NUMBER}/comments" --input - >/dev/null
fi
