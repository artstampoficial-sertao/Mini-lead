#!/usr/bin/env python3
"""Offline, read-only validation of two SMK-37 flash dumps."""
import argparse
import hashlib
from pathlib import Path

def verify(a, b):
    if len(a) != 0x100000 or len(b) != 0x100000:
        raise ValueError("Both dumps must be exactly 1048576 bytes")
    if a != b:
        raise ValueError("Independent reads differ")
    if a[0xC1224:0xC122B] != b"trimdat":
        raise ValueError("Calibration marker missing")
    return hashlib.sha256(a).hexdigest()

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("first", type=Path)
    p.add_argument("second", type=Path)
    args = p.parse_args()
    try:
        if args.first.samefile(args.second):
            raise ValueError("Use two separate independent reads")
        digest = verify(args.first.read_bytes(), args.second.read_bytes())
    except (OSError, ValueError) as exc:
        p.exit(1, f"FAIL: {exc}\n")
    print("PASS: matching full dumps and calibration marker; SHA-256:", digest)
    print("Physical recovery remains unverified. Keep dumps private.")

if __name__ == "__main__":
    main()
