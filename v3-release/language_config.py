"""Shared language route keys and standards-compliant page language tags."""
LANGUAGE_KEYS = ("ru", "en", "fr", "de", "es", "zh")

def language_tag(key):
    return "zh-Hans" if key == "zh" else key

def language_label(key):
    return "中文" if key == "zh" else key.upper()
