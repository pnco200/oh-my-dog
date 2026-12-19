import { ADAPTER_EVENTS, SafeEventEmitterProvider } from "@web3auth/base";
import { Web3Auth } from "@web3auth/modal";
import { 
  createContext, FunctionComponent, ReactNode, useCallback, 
  useContext, useEffect, useState 
} from "react";
import { CHAIN_CONFIG, CHAIN_CONFIG_TYPE } from "./config/chainConfig";
import { WEB3AUTH_NETWORK_TYPE } from "./config/web3AuthNetwork";
import { getWalletProvider, IWalletProvider } from "./walletProvider";
import { WALLET_ADAPTERS } from "@web3auth/base";
import  {getSafeChainConfig, getSafeNetworkConfig } from "./../envs/typeSafe";
import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import { useAddress, useSDK, } from "@thirdweb-dev/react";

export interface IWeb3AuthContext {
  sdk: ThirdwebSDK | undefined;
  web3Auth: Web3Auth | null;
  provider: IWalletProvider | null;
  isLoading: boolean;
  chain: string;
  user: unknown;
  userPrivateKey : unknown;
  userWalletAddress : unknown;
  login: () => Promise<any>;
  logout: () => Promise<void>;
  getUserInfo: () => Promise<any>;
  signMessage: () => Promise<any>;
  getAccounts: () => Promise<any>;
  getBalance: () => Promise<any>;
  signTransaction: () => Promise<void>;
  signAndSendTransaction: () => Promise<void>;
  getPrivateKey: () => Promise<any>;
  getSigner: () => Promise<any>;
  setPriceInSdk: (price: number, thirdweb?:boolean) => any;
};

export const Web3AuthContext = createContext<IWeb3AuthContext>({
  sdk: undefined,
  web3Auth: null,
  provider: null,
  isLoading: false,
  chain: "",
  user: null,
  userPrivateKey : '',
  userWalletAddress : '',
  login: async () => {},
  logout: async () => {},
  getUserInfo: async () => {},
  signMessage: async () => {},
  getAccounts: async () => {},
  getBalance: async () => {},
  signTransaction: async () => {},
  signAndSendTransaction: async () => {},
  getPrivateKey: async () => {},
  getSigner: async () => {},
  setPriceInSdk: (price: number, thirdweb?:boolean) => {}
});

export function useWeb3Auth(): IWeb3AuthContext {
  return useContext(Web3AuthContext);
};

interface IWeb3AuthState {
  children?: ReactNode;
  web3AuthNetwork: WEB3AUTH_NETWORK_TYPE;
  chain: CHAIN_CONFIG_TYPE;
};

interface IWeb3AuthProps {
  children?: ReactNode;
  web3AuthNetwork: WEB3AUTH_NETWORK_TYPE;
  chain: CHAIN_CONFIG_TYPE;
};

const chainConfig = getSafeChainConfig();

export const Web3AuthProvider: FunctionComponent<IWeb3AuthState> = (
  { children, web3AuthNetwork, chain }: IWeb3AuthProps
) => {
  const [web3Auth, setWeb3Auth] = useState<Web3Auth | null>(null);
  const [provider, setProvider] = useState<IWalletProvider | null>(null);
  const [user, setUser] = useState<unknown | null>(null);
  const [userWalletAddress, setWalletAddress] = useState<unknown>('');
  const [userPrivateKey, setPrivateKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sdk, setSdk] = useState<ThirdwebSDK>();
  const [priceInNumber, setPriceInNumber] = useState<number>(-1);

  const thirdwebSdk = useSDK();
  
  const setWalletProvider = useCallback( async (web3authProvider: SafeEventEmitterProvider) => {
      const walletProvider = getWalletProvider(chain, web3authProvider);
      setProvider(walletProvider);     
      const wallet = await walletProvider.getAccounts(); 
      setWalletAddress(wallet[0]);
    }, [chain]
  );

  useEffect(() => {
    const subscribeAuthEvents = (web3auth: Web3Auth) => {
      // Can subscribe to all ADAPTER_EVENTS and LOGIN_MODAL_EVENTS
      web3auth.on(ADAPTER_EVENTS.CONNECTED, (data: unknown) => {
        setUser(data);
      });

      web3auth.on(ADAPTER_EVENTS.CONNECTING, () => {
      });

      web3auth.on(ADAPTER_EVENTS.DISCONNECTED, () => {
        setUser(null);
      });

      web3auth.on(ADAPTER_EVENTS.ERRORED, (error) => {
      });
    };

    const currentChainConfig = CHAIN_CONFIG[chain];

    async function init() {
      try {
        const { Web3Auth } = await import("@web3auth/modal");
        const { OpenloginAdapter } = await import("@web3auth/openlogin-adapter");

        const clientId = process.env.NEXT_PUBLIC_WEB3AUTH_CLIENTID!;
        setIsLoading(true);

        const web3AuthInstance = new Web3Auth({
          chainConfig: currentChainConfig,
          // get your client id from https://dashboard.web3auth.io
          clientId,
          uiConfig: {
            appName:"THC",
            appLogo: process.env.NEXT_PUBLIC_APP_LOGO,
            theme: "dark",
            defaultLanguage: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE,
          },
        });

        const adapter = new OpenloginAdapter({ 
            adapterSettings: { 
              clientId,
              network: web3AuthNetwork,
              whiteLabel: {
                name: "THC",
                logoDark: process.env.NEXT_PUBLIC_APP_LOGO,
                logoLight: process.env.NEXT_PUBLIC_APP_LOGO,
                defaultLanguage: "en",
              },
            }
        });

        web3AuthInstance.configureAdapter(adapter);
        subscribeAuthEvents(web3AuthInstance);
        setWeb3Auth(web3AuthInstance);

        await web3AuthInstance.initModal({
          // @ts-ignore
          modalConfig: {
            [WALLET_ADAPTERS.OPENLOGIN]: {
              label: "openlogin",
              loginMethods: {
                reddit: {
                  showOnModal: false,
                },
                facebook: {
                  showOnModal: false,
                },
                twitter: {
                  showOnModal: false,
                },
                google: {
                  showOnModal: false,
                },
                twitch:{
                  showOnModal:false
                },
                apple:{
                  showOnModal:false
                },
                line:{
                  showOnModal:false
                },
                kakao:{
                  showOnModal:false
                },
                linkedin:{
                  showOnModal:false
                },
                jwt:{
                  showOnModal:false
                },
                weibo:{
                  showOnModal:false
                },
                wechat:{
                  showOnModal:false
                },
                discord:{
                  showOnModal:false
                },
                github:{
                  showOnModal:false
                },
                sms_passwordless:{
                  showOnModal:false
                }
              },
              // setting it to false will hide all social login methods from modal.
              showOnModal: true,
            },   
            [WALLET_ADAPTERS.WALLET_CONNECT_V1]: {
              showOnModal: false
            },            
            [WALLET_ADAPTERS.WALLET_CONNECT_V2]: {
              showOnModal: false
            },           
            [WALLET_ADAPTERS.TORUS_EVM]: {
              showOnModal: false
            },         
            [WALLET_ADAPTERS.COINBASE]: {
              showOnModal: false
            },
            [WALLET_ADAPTERS.METAMASK]: {
              showOnModal: false
            },             
          },
        });
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [chain, web3AuthNetwork, setWalletProvider]);

  const login = async () => {
    if (!web3Auth) {
      return;
    };
    try {
      const localProvider = await web3Auth.connect();
      setWalletProvider(localProvider!);
      if (localProvider) {
        //Avoid fetching metamask private key since it won't be there. It throws an error
        if (web3Auth.cachedAdapter != 'metamask') {
          await getPrivateKey();  
        };
        return true;
      };
    }
    catch(error){
      //Give the user another opportunity to login in case of failure / closure
      await login();
      return false;
    }
  };

  const logout = async () => {
    if (!web3Auth) {
      return;
    };
    await web3Auth.logout();
    setProvider(null);
    setWalletAddress(null);
    setUser(null);
    setPrivateKey(null);
    setSdk(undefined);
  };

  const getUserInfo = async () => {
    if (!web3Auth) {
      return;
    };
    const user = await web3Auth.getUserInfo();
    setUser(user);
  };

  const getAccounts = async () => {
    if (!provider) {
      return;
    };
    const wallet = await provider.getAccounts();
    //const signer = await provider.getSigner()!;
    setWalletAddress(wallet)
    return wallet;
  };

  const getBalance = async () => {
    if (!provider) {
      return;
    }
    return await provider.getBalance();
  };

  const getSigner = async () => {
    if (!provider) {
      return;
    }

    if(!provider.getSigner)
      return;
      
    const signer = await provider.getSigner();
    return signer;
  };

  const signMessage = async () => {
    if (!provider) {
      return;
    }
    await provider.signMessage();
  };

  const signTransaction = async () => {
    if (!provider) {
      return;
    }
    await provider.signTransaction();
  };

  const signAndSendTransaction = async () => {
    if (!provider) {
      return;
    }
    await provider.signAndSendTransaction();
  };

  const getPrivateKey = async () => {
    if (!web3Auth) {
      return;
    }    
    try {
      const privateKey = await web3Auth!.provider!.request({
        method: "eth_private_key"
      });
      setPrivateKey(privateKey as string);
    } catch (error) {
      console.log(error);
    }
  };

  const setSdkProdiver = async (localUser: any, price?: number) => {
    if (localUser && Object.keys(localUser!).length > 0) {
      const privateKey = await web3Auth?.provider?.request({
        method: "eth_private_key"
      });

      const tempSdk = ThirdwebSDK.fromPrivateKey(
        privateKey as string,
        chainConfig,
        (price != undefined || price != null) ? price > 0 ?
        { 
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          }
        } :
        {
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          },
          gasless: {
            openzeppelin: {
              relayerUrl: process.env.NEXT_PUBLIC_OPENZEPPELIN_URL!
            }
          }
        } :
        {
          readonlySettings:{
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          }
        }
      );
      setSdk(tempSdk);
      return (tempSdk);
    } else {
      const signer = await getSigner();
      const tempSdk = ThirdwebSDK.fromSigner(
        signer!,
        chainConfig,
        (price != undefined || price != null)? price > 0 ? { 
          readonlySettings: {
          chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
          rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
        }
        } :
        {
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          },
          gasless: {
            openzeppelin: {
              relayerUrl: process.env.NEXT_PUBLIC_OPENZEPPELIN_URL!
            }
          }
        } :
        {
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          }
        }
      );
      setSdk(tempSdk);
      return (tempSdk)
    };
  };

  useEffect(() => {(
    async () => {
      if (provider) {
        const localUser = await web3Auth?.getUserInfo();

        if (localUser && Object.keys(localUser!).length > 0) {
          const privateKey = await web3Auth?.provider?.request({
            method: "eth_private_key"
          });

          const wallet = await provider?.getAccounts();

          if (wallet && privateKey) {
            setWalletAddress(wallet[0]);
          };
        };

        setSdkProdiver(localUser);
      };
    })();
  }, [provider]);

  //Use effect to keep the session connected along tabs or refresh
  useEffect(() => {(
    async () => {
      if (web3Auth != null) {
        //@ts-ignore user.reconnected is not recognized
        if (web3Auth.status == 'connected' && user.reconnected) {
          const localProvider = await web3Auth.connect();
          setWalletProvider(localProvider!);
        };
      };
    })();
  }, [web3Auth?.status]);
  
  const setPriceInSdk = async (price: number, thirdweb?: boolean) => {
    setPriceInNumber(price);
    let sdk: ThirdwebSDK;

    if (!thirdweb) {
      const localUser = await web3Auth?.getUserInfo();

      if (localUser && Object.keys(localUser!).length > 0) {
        const privateKey = await web3Auth?.provider?.request({
          method: "eth_private_key"
        });
        const wallet = await provider?.getAccounts();
        if (wallet && privateKey) {
          setWalletAddress(wallet[0]);
        };
      };
      
      sdk = await setSdkProdiver(localUser, price);
    } else {
      const signer = await thirdwebSdk?.getSigner();

      sdk = ThirdwebSDK.fromSigner(
        signer!,
        chainConfig,
        (price != undefined || price != null) ? price > 0 ? 
        { 
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          }
        } :
        {
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          },
          gasless: {
            openzeppelin: {
              relayerUrl: process.env.NEXT_PUBLIC_OPENZEPPELIN_URL!
            }
          }
        } :
        {
          readonlySettings: {
            chainId: Number(process.env.NEXT_PUBLIC_ACTIVE_CHAIN_ID),
            rpcUrl: process.env.NEXT_PUBLIC_RPC_ADDRESS!
          }
        }
      );
      setSdk(sdk);
    };

    return sdk;
  };

  const contextProvider = {
    web3Auth,
    chain,
    provider,
    user,
    isLoading,
    userPrivateKey,
    userWalletAddress,
    login,
    logout,
    getUserInfo,
    getAccounts,
    getBalance,
    signMessage,
    signTransaction,
    signAndSendTransaction,
    getPrivateKey,
    getSigner,
    sdk,
    setPriceInSdk
  };
  
  return (
    <Web3AuthContext.Provider 
      value={contextProvider}
    >
      {children}
    </Web3AuthContext.Provider>
  );
};
