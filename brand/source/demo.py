"""Runs the snippets the banner shows and prints what each one really output, as JSON."""
import base64
import contextlib
import io
import json
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

# Replaces any real TEST_ACCOUNTS in the builder's shell, so only made-up accounts can reach the banner.
os.environ["TEST_ACCOUNTS"] = base64.b64encode(json.dumps({
    "alice@example.com": {"password": "made-up"},
    "bob@example.com": {"password": "made-up", "provider": "google"},
}).encode()).decode()

SNIPPETS = {
    "codes": [
        'uri = ("otpauth://totp/Example:alice"\n       "?secret=JBSWY3DPEHPK3PXP&issuer=Example")',
        "otp = OTPAuth(uri)",
        "generate_otp(otp.get_secret())",
    ],
    "sign_in": [
        "accounts = AccountsDeserializer()  # made-up, from TEST_ACCOUNTS",
        "for email, account in accounts.get_all_accounts().items():\n"
        "    print(email, LoginMethod.derive_login_provider(account).__name__)",
    ],
}

from chatgpt.auth.accounts_deserializer import AccountsDeserializer
from chatgpt.auth.generate_otp import generate_otp
from chatgpt.auth.login_method import LoginMethod
from chatgpt.auth.otp_auth.otp_auth import OTPAuth


def run(source):
    scope = dict(globals())
    lines = []
    for snippet in source:
        first, *rest = snippet.split("\n")
        lines.append([">>> ", first])
        lines.extend(["... ", line] for line in rest)
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            # "single" echoes a bare expression's value, as the interpreter prompt does.
            exec(compile(snippet + "\n", "<banner>", "single"), scope)
        lines.extend(["", line] for line in output.getvalue().splitlines())
    return lines


print(json.dumps({name: run(source) for name, source in SNIPPETS.items()}))
