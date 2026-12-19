//import { ChainId } from "@thirdweb-dev/sdk";
import { CHAIN_CONFIG_TYPE } from "../web3/config/chainConfig";
import { WEB3AUTH_NETWORK_TYPE } from "../web3/config/web3AuthNetwork";

/**
* 
* @param network the 
* @returns 
*/

export const getSafeNetworkConfig = (): WEB3AUTH_NETWORK_TYPE => {
  const network = process.env.NEXT_PUBLIC_NETWORK;
  if (network == 'mainnet')
    return network;
  
  return "testnet";
};

export const getSafeChainConfig = (): CHAIN_CONFIG_TYPE => {
  const chain = process.env.NEXT_PUBLIC_CHAIN;
  if (chain == 'polygon')
    return chain;
  
  return "mumbai";  
};

//export const getActiveChainId = () : ChainId => {
//  const activeChain = process.env.NEXT_PUBLIC_ACTIVE_CHAIN;
//  if(activeChain == 'Polygon'){
//    return 137;
//  }
//
//  return 80001;  
//}