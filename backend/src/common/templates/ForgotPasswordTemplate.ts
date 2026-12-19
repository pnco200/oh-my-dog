export function ForgotPasswordTemplate() {
  return (
    "It seems like you forgot your password for Build3r. If this is true, click the link below to reset your password.<br/><br/>" +
    "<a href='{url}'>Reset my password</a><br/><br/>" +
    "If you did not forget your password, please disregard this email.<br/><br/>" +
    "<b>Build3r</b>"
  );
}

export function ForgotPasswordSubject() {
  return (
    "Your new password is just a few clicks away"
  );
}