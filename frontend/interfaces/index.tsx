import { AlertColor } from "@mui/material";

export interface Contract {
    id: number;
    image: string;
    name: string;
    slug: string;
    symbol: string;
    description: string;
    recipient: string;
    royalty_address: string;
    royalty_percentage: number;
    fees_address: string;
    fees_percentage: number;
    address: string;
    owner: string;
    deletedAt: string | null;
    createdDate: string;
};

export interface Nft {
    id: number;
    name: string;
    description: string;
    tokenId: number;
    deletedAt: string | null;
    contract: Contract;
};

export interface PropertyOrRanking {
    value: string;
    trait_type: string;
}

export interface BoostOrStat {
    display_type: string;
    trait_type: string;
    value: number;
};

export interface Metadata {
    id: number;
    name: string;
    slug: string;
    description: string;
    animation_url: string | null;
    external_url: string;
    image: string;
    properties: PropertyOrRanking[] | [];
    boosts: BoostOrStat[] | [];
    rankings: PropertyOrRanking[] | [];
    stats: BoostOrStat [] | [];
    isUsed: boolean;
    deletedAt: string | null;
};

export interface ActiveClaimConditions {
    id: string;
    quantityLimitPerTransaction: number | null;
    startTime: string;
    price: number;
    maxClaimable: number;
    maxQuantity: number;
    waitInSeconds: number | null;
    snapshoot: number | null;
    createdAt: string;
    useUuid: boolean;
    deletedAt: string | null;
    nft: Nft,
    metadata: Metadata
};

export interface Promotion {
    id: string;
    name: string;
    createdAt: string;
    title: string;
    subtitle: string;
    claimTitle: string;
    claimLink: string;
    claimText: string;
    footerText: string;
    sections: string;
    claimImage: string;
    headerImage: string;
    joinDiscordLink: string;
    layoutType: string;
    colorAccents: string;
    faq: string;
    deletedAt: string | null;
};

export interface Faq {
    question: string;
    response: string;
}

export interface Section {
    image: string;
    content: string;
}

export interface ColorAccents {
    accentColor: string;
    secondaryColor: string;
    navbarColor: string;
    gradientFirstColor: string;
    gradientSecondColor: string;
};

export interface LoaderProps {
    open: boolean;
};

export interface LoginModalProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setBtnLoading: React.Dispatch<React.SetStateAction<boolean>>;
    login: () => Promise<void>;
    setLoginType: React.Dispatch<React.SetStateAction<string>>;
    setSocialLogin: React.Dispatch<React.SetStateAction<boolean>>;
    contractAddress: string;
};

export interface PromotionProps {
    promotion: Promotion;
    faq: Faq[];
    sections: Section[];
    colorAccents: ColorAccents;
    contractAddress: string;
    nftTokenId: number;
    openSnackbar: (message: string, severity: AlertColor) => void;
    login: () => Promise<void>;
    logout: () => Promise<void>;
    claimMethod: () => Promise<void>;
    setPublicAddress: React.Dispatch<React.SetStateAction<string>>;
    publicAddress: string;
    truePublicAddress: string;
    setLoginType: React.Dispatch<React.SetStateAction<string>>;
    setEmailAddress: React.Dispatch<React.SetStateAction<string>>;
    setAmountToClaim: React.Dispatch<React.SetStateAction<number>>;
    amountToClaim: number;
    totalPrice: number;
    privateKey: string;
    setPrivateKey: React.Dispatch<React.SetStateAction<string>>;
    btnLoading: boolean;
    setBtnLoading: React.Dispatch<React.SetStateAction<boolean>>;
    userInfo: undefined;
    loader: boolean;
    setLoader: React.Dispatch<React.SetStateAction<boolean>>;
    claimedSupply: number;
    isDarkMode: boolean;
};

export interface UuiModalProps {
    isOpen: boolean;
    loader: boolean;
    setInputUuid: React.Dispatch<React.SetStateAction<string>>;
    setManualUuid: React.Dispatch<React.SetStateAction<boolean>>;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setBtnLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setLoader: React.Dispatch<React.SetStateAction<boolean>>;
};

export interface Error {
    isError: boolean;
    code: string;
    statusCode: string;
    message: string;
};
