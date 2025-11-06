import requests
import json
import time
from pathlib import Path

# ===============================
# CONFIGURATION
# ===============================
FREQ_URL = "https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_full.txt"
OUTPUT_FILE = "word_list.json"

BEGINNER_LIMIT = 1000         # top 1,000 words
INTERMEDIATE_LIMIT = 10000    # top 10,000 words
ADVANCED_LIMIT = 20000        # up to 20,000 words (customize freely)
API_DELAY = 0.15              # delay between API calls (avoid throttling)
MAX_WORDS = 3000              # limit total fetched words (change if you want more)

# ===============================
# STEP 1. Load or download frequency list
# ===============================
print("📥 Downloading frequency list...")
freq_path = Path("en_full.txt")
if not freq_path.exists():
    freq_path.write_text(requests.get(FREQ_URL).text)
    print("✅ Downloaded frequency list.")
else:
    print("✅ Using cached en_full.txt")

words = []
with open(freq_path, "r", encoding="utf-8") as f:
    for line in f:
        parts = line.strip().split()
        if len(parts) >= 1:
            w = parts[0].lower()
            # Skip weird tokens like punctuation or numbers
            if w.isalpha():
                words.append(w)

print(f"Loaded {len(words):,} words from frequency list.")

# ===============================
# STEP 2. Categorize by frequency rank
# ===============================
def get_level(rank):
    if rank < BEGINNER_LIMIT:
        return "beginner"
    elif rank < INTERMEDIATE_LIMIT:
        return "intermediate"
    elif rank < ADVANCED_LIMIT:
        return "advanced"
    else:
        return None

# ===============================
# STEP 3. Fetch definitions
# ===============================
def fetch_definition(word):
    url = f"https://api.dictionaryapi.dev/api/v2/entries/en/{word}"
    r = requests.get(url)
    if r.status_code == 200:
        try:
            data = r.json()
            meanings = data[0].get("meanings", [])
            if meanings:
                defs = meanings[0].get("definitions", [])
                if defs:
                    return defs[0]["definition"]
        except Exception:
            pass
    return None

# ===============================
# STEP 4. Generate JSON
# ===============================
print("📖 Fetching definitions (this will take a while)...")

result = []
count = 0

for i, w in enumerate(words):
    if count >= MAX_WORDS:
        break

    level = get_level(i)
    if not level:
        continue

    definition = fetch_definition(w)
    if definition:
        result.append({
            "word": w,
            "definition": definition,
            "level": level
        })
        count += 1
        print(f"✅ {count}. {w} ({level})")
    else:
        print(f"⚠️  No definition for '{w}'")

    time.sleep(API_DELAY)

# ===============================
# STEP 5. Save
# ===============================
print(f"\n💾 Saving {len(result)} words to {OUTPUT_FILE}...")
with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)
print("✅ Done!")
