namespace NodeJS {
    interface ProcessEnv {
        //OVERALL
        SKIP_PREFLIGHT_CHECK: boolean;
        GENERATE_SOURCEMAP: boolean;
        NEXT_SERVICE_URL: string;
        FAST_REFRESH: boolean;
        NODE_OPTIONS: string;
        NEXT_PUBLIC_APP_LOGO: string;
        NEXT_PUBLIC_DEFAULT_LANGUAGE: string;
        SECRET_API_KEY: string;
        //CHAINS AND NETWORKS
        NEXT_PUBLIC_NETWORK: "mainnet" | "testnet" | "cyan";
        NEXT_PUBLIC_CHAIN: "mainnet" | "solana" | "polygon" | "mumbai"
        NEXT_PUBLIC_CHAIN_SLUG: string;
        NEXT_PUBLIC_ACTIVE_CHAIN: string;
        NEXT_PUBLIC_ACTIVE_CHAIN_NAME: string;
        NEXT_PUBLIC_ACTIVE_CHAIN_SHORTNAME: string;
        NEXT_PUBLIC_ACTIVE_CHAIN_ID: number;
        NEXT_PUBLIC_TESTNET: boolean;
        NEXT_PUBLIC_CHAIN_ICON_URL: string;
        // CURRENCY
        NEXT_PUBLIC_CURRENCY_DECIMALS: number;
        NEXT_PUBLIC_CURRENCY_NAME: string;
        NEXT_PUBLIC_CURRENCY_SYMBOL: string;
        //RPC
        NEXT_PUBLIC_RPC_ADDRESS: string;
        //WEB3
        NEXT_PUBLIC_WEB3AUTH_CLIENTID: string;
        //OPENZEPPELIN
        NEXT_PUBLIC_OPENZEPPELIN_URL: string;
    }
};
