import { SafeEventEmitterProvider } from "@web3auth/base";
import { ethers } from "ethers";
import ethProvider from "./ethProvider";

export interface IWalletProvider {
  getAccounts: () => Promise<any>;
  getBalance: () => Promise<any>;
  signAndSendTransaction: () => Promise<void>;
  signTransaction: () => Promise<void>;
  signMessage: () => Promise<void>;
  getSigner?: () => Promise<ethers.providers.JsonRpcSigner | undefined>;
};

export const getWalletProvider = (
  chain: string, provider: SafeEventEmitterProvider
): IWalletProvider => {
  return ethProvider(provider);
};
