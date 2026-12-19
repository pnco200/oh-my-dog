export function WalletRegisterTemplate() {
  return (
    "Hi,<br/><br/>" +
    "Thanks for signing up to BigFan!" +
    "Here are your new wallet details which we really do suggest you keep in a safe place offline and then delete this email:<br/><br/>" +
    "Your Wallet address: {walletAddress}<br/>" +
    "Private Key: {privateKey}<br/><br/>"
  );
}

export function WalletRegisterSubject() {
  return (
    "Here’s your new wallet address for THC"
  );
}