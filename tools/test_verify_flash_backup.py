"""Synthetic regression tests; no physical recovery claim."""
import hashlib
import unittest
from verify_flash_backup import verify

class FlashBackupTests(unittest.TestCase):
    def setUp(self):
        self.dump = bytearray(0x100000)
        self.dump[0xC1224:0xC122B] = b'trimdat'
        self.dump = bytes(self.dump)

    def test_valid(self):
        self.assertEqual(verify(self.dump, self.dump), hashlib.sha256(self.dump).hexdigest())

    def test_short(self):
        with self.assertRaisesRegex(ValueError, '1048576'):
            verify(self.dump[:-1], self.dump)

    def test_long(self):
        with self.assertRaisesRegex(ValueError, '1048576'):
            verify(self.dump, self.dump + b'\0')

    def test_different(self):
        with self.assertRaisesRegex(ValueError, 'differ'):
            verify(self.dump, b'\1' + self.dump[1:])

    def test_missing_marker(self):
        blank = bytes(0x100000)
        with self.assertRaisesRegex(ValueError, 'marker'):
            verify(blank, blank)

if __name__ == '__main__':
    unittest.main()
