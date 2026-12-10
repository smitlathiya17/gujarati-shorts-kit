"""Gujarati language helpers: digits, number words, and text checks used across the kit."""
import re

GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯"

# Number words 1-50, as a narrator says them ("ભાગ દસ માં ...").
NUM_WORDS = {
    1: "એક", 2: "બે", 3: "ત્રણ", 4: "ચાર", 5: "પાંચ", 6: "છ", 7: "સાત", 8: "આઠ", 9: "નવ", 10: "દસ",
    11: "અગિયાર", 12: "બાર", 13: "તેર", 14: "ચૌદ", 15: "પંદર", 16: "સોળ", 17: "સત્તર", 18: "અઢાર", 19: "ઓગણીસ", 20: "વીસ",
    21: "એકવીસ", 22: "બાવીસ", 23: "ત્રેવીસ", 24: "ચોવીસ", 25: "પચીસ", 26: "છવ્વીસ", 27: "સત્તાવીસ", 28: "અઠ્ઠાવીસ", 29: "ઓગણત્રીસ", 30: "ત્રીસ",
    31: "એકત્રીસ", 32: "બત્રીસ", 33: "તેત્રીસ", 34: "ચોત્રીસ", 35: "પાંત્રીસ", 36: "છત્રીસ", 37: "સાડત્રીસ", 38: "આડત્રીસ", 39: "ઓગણચાલીસ", 40: "ચાલીસ",
    41: "એકતાલીસ", 42: "બેતાલીસ", 43: "તેતાલીસ", 44: "ચુંમાલીસ", 45: "પિસ્તાલીસ", 46: "છેતાલીસ", 47: "સુડતાલીસ", 48: "અડતાલીસ", 49: "ઓગણપચાસ", 50: "પચાસ",
}


def gu_digits(n) -> str:
    """12 -> '૧૨' (for on-screen text such as calendar icons)."""
    return "".join(GU_DIGITS[int(c)] if c.isdigit() else c for c in str(n))


def num_word(n: int) -> str:
    """12 -> 'બાર'. Falls back to Gujarati digits above 50."""
    return NUM_WORDS.get(n, gu_digits(n))


GUJARATI_RE = re.compile(r"[઀-૿]")


def is_gujarati(text: str, min_share: float = 0.5) -> bool:
    """True if at least min_share of the letters are Gujarati script."""
    letters = [c for c in text if c.isalpha()]
    if not letters:
        return False
    return sum(bool(GUJARATI_RE.match(c)) for c in letters) / len(letters) >= min_share


def word_count(text: str) -> int:
    return len([w for w in re.split(r"[\s,.!?…:;—\-]+", text) if w])


# Phrases that turn a story into a promise. Devotional and folk content should be told as belief
# ("ભક્તો માને છે", "લોકકથા મુજબ"), never as a guarantee of health, money or legal outcomes.
RISKY = [
    "ગેરંટી", "ગૅરંટી", "૧૦૦%", "100%", "ચોક્કસ ઈલાજ", "દવા છોડ", "રોગ મટી જશે", "કેન્સર", "પૈસા ડબલ",
    "કાળો જાદુ દૂર", "વશીકરણ", "બલિ", "guarantee", "cure",
]
# Words that signal the line is told as belief/legend (good practice for miracles).
BELIEF_MARKERS = ["માને છે", "લોકકથા", "લોકવાયકા", "કથા કહે છે", "કહેવાય છે", "મુજબ", "શ્રદ્ધા"]


def risky_phrases(text: str):
    low = text.lower()
    return [w for w in RISKY if w.lower() in low]
