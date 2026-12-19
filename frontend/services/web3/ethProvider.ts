import { SafeEventEmitterProvider } from "@web3auth/base";
import { useSigner } from '@thirdweb-dev/react';
import { BigNumberish, ethers } from 'ethers';
import Web3 from "web3";
import { IWalletProvider } from "./walletProvider";

const EthProvider = (safeProvider: SafeEventEmitterProvider): IWalletProvider | any => {

  const getSigner = async () => {
    try {
      const providerTmp = new ethers.providers.Web3Provider(safeProvider)
      const signer = providerTmp.getSigner()      
      return signer;
    } catch (error) {
      console.error("Error", error);
    }
  };

  const getAccounts = async () => {
    try {
      const web3 = new Web3(safeProvider as any);
      const accounts = await web3.eth.getAccounts();
      return accounts;
    } catch (error) {
      console.error("Error", error);
    }
  };

  const getBalance = async () => {
    try {
      const web3 = new Web3(safeProvider as any);
      const accounts = await web3.eth.getAccounts();
      const balance = await web3.eth.getBalance(accounts[0]);
      return balance
    } catch (error) {
      console.error("Error", error);
    }
  };

  const signMessage = async () => {
    try {
      const pubKey = (await safeProvider.request({ method: "eth_accounts" })) as string[];
      const web3 = new Web3(safeProvider as any);
      const message = "0x47173285a8d7341e5e972fc677286384f802f8ef42a5ec5f03bbfa254cb01fad";
      (web3.currentProvider as any)?.send(
        {
          method: "eth_sign",
          params: [pubKey[0], message],
          from: pubKey[0],
        },
        (err: Error, result: any) => {
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const signAndSendTransaction = async () => {
    try {
      const web3 = new Web3(safeProvider as any);
      const accounts = await web3.eth.getAccounts();
      const txRes = await web3.eth.sendTransaction({
        from: accounts[0],
        to: accounts[0],
        value: web3.utils.toWei("0.01"),
      });
    } catch (error) {
      console.log(error);
    }
  };
  
  const signTransaction = async () => {
    try {
      const web3 = new Web3(safeProvider as any);
      const accounts = await web3.eth.getAccounts();
      // only supported with social logins (openlogin adapter)
      const txRes = await web3.eth.signTransaction({
        from: accounts[0],
        gas: 21000,
        to: accounts[0],
        value: web3.utils.toWei("0.01"),
      });
    } catch (error) {
      console.log(error);
    }
  };

  return { 
    getAccounts, getBalance, signMessage, 
    signAndSendTransaction, signTransaction, getSigner 
  };
};

export default EthProvider;
