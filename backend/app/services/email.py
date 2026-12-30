"""Outgoing email over SMTP (works with Brevo, Resend, Gmail app passwords, Zoho and similar).

Email is switched off until SMTP_HOST and SMTP_FROM are set. While it is off, sign ups are verified
automatically so local development and tests need no mail server.
"""

import logging
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr, make_msgid

from ..config import get_settings

log = logging.getLogger("haven.email")


class EmailError(RuntimeError):
    pass


def email_enabled() -> bool:
    s = get_settings()
    return bool(s.smtp_host and s.smtp_from)


def send_email(to: str, subject: str, text: str, html: str | None = None) -> None:
    s = get_settings()
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = formataddr((s.smtp_from_name, s.smtp_from))
    msg["To"] = to
    msg["Message-ID"] = make_msgid(domain=s.smtp_from.split("@")[-1])
    msg.set_content(text)
    if html:
        msg.add_alternative(html, subtype="html")
    context = ssl.create_default_context()
    try:
        if s.smtp_security == "ssl" or s.smtp_port == 465:
            server = smtplib.SMTP_SSL(s.smtp_host, s.smtp_port, timeout=20, context=context)
        else:
            server = smtplib.SMTP(s.smtp_host, s.smtp_port, timeout=20)
            if s.smtp_security != "none":
                server.starttls(context=context)
        with server:
            if s.smtp_user:
                server.login(s.smtp_user, s.smtp_password)
            server.send_message(msg)
    except (smtplib.SMTPException, OSError) as exc:
        log.warning("Email to %s failed: %s", to, exc)
        raise EmailError("We could not send the email right now. Please try again in a minute.") from exc


_PURPOSES = {
    "verify": {
        "lead": "Use this code to verify your email and finish creating your account.",
        "where": "Enter it on the sign up page to finish creating your account.",
        "ignore": "If you did not sign up, you can ignore this email.",
        "label": "verification code",
    },
    "reset": {
        "lead": "Use this code to choose a new password for your account.",
        "where": "Enter it on the reset password page to choose a new password.",
        "ignore": "If you did not ask to reset your password, you can ignore this email. Your password stays the same.",
        "label": "password reset code",
    },
}


def send_verification_code(to: str, name: str, code: str, minutes: int) -> None:
    send_code_email(to, name, code, minutes, "verify")


def send_reset_code(to: str, name: str, code: str, minutes: int) -> None:
    send_code_email(to, name, code, minutes, "reset")


def send_code_email(to: str, name: str, code: str, minutes: int, purpose: str) -> None:
    words = _PURPOSES[purpose]
    first = (name or "there").split()[0]
    text = (
        f"Hi {first},\n\n"
        f"Your Programmers Heaven {words['label']} is {code}\n\n"
        f"{words['where']} The code works for {minutes} minutes.\n\n"
        f"{words['ignore']}\n\n"
        "Programmers Heaven\nA Moonwalker AI product\n"
    )
    html = f"""<!doctype html>
<html><body style="margin:0;background:#f3f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f1b2d">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #e2e7ef;border-radius:6px">
        <tr><td style="background:#0f1f3d;padding:20px 28px;border-radius:6px 6px 0 0">
          <span style="color:#ffffff;font-size:17px;font-weight:bold">Programmers Heaven</span>
        </td></tr>
        <tr><td style="padding:28px">
          <p style="margin:0 0 12px;font-size:16px">Hi {first},</p>
          <p style="margin:0 0 20px;font-size:15px;line-height:22px">{words['lead']}</p>
          <div style="font-size:34px;letter-spacing:10px;font-weight:bold;text-align:center;background:#f3f5f9;border:1px solid #e2e7ef;border-radius:4px;padding:16px 0;margin:0 0 20px">{code}</div>
          <p style="margin:0 0 8px;font-size:14px;color:#51607a">The code works for {minutes} minutes.</p>
          <p style="margin:0;font-size:14px;color:#51607a">{words['ignore']}</p>
        </td></tr>
        <tr><td style="padding:16px 28px;border-top:1px solid #e2e7ef;font-size:12px;color:#8592a8">A Moonwalker AI product</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>"""
    send_email(to, f"{code} is your Programmers Heaven code", text, html)
