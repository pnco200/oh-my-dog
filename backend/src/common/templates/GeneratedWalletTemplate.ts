export function GenerateWalletTemplate() {
  return (
    "Hi,<br/><br/>" +
    "Thanks for signing up to THC!" +
    "Here are your new wallet details which we really do suggest you keep in a safe place offline and then delete this email:<br/><br/>" +
    "<b>Your Wallet address:</b> {walletaddress}<br/>" +
    "<b>Private Key:</b> {privatekey}<br/><br/>" 
  );
};

export function GenerateWalletSubject() {
  return (
    "Here's your new wallet address for THC"
  );
};