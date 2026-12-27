import unittest

from infrastructure.config import Settings


class SettingsTests(unittest.TestCase):
    def test_default_language_model_is_qwen3_1_7b(self):
        self.assertEqual(
            Settings.model_fields["language_model"].default,
            "qwen3:1.7b",
        )


if __name__ == "__main__":
    unittest.main()
