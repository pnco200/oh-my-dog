import { useEffect, useState, useLayoutEffect } from "react";
import Link from 'next/link';
import { 
    Button, Divider, CircularProgress, Grid, Menu, 
    MenuItem, Typography, useMediaQuery 
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { ConnectWallet } from "@thirdweb-dev/react";
import { useAddress } from "@thirdweb-dev/react";
import Marquee from "react-fast-marquee";
import {
    Accordion, AccordionItem, AccordionItemHeading,
    AccordionItemButton, AccordionItemPanel,
} from 'react-accessible-accordion';
import CookieConsent from "react-cookie-consent";
import LogInModal from "./LogInModal";
import Image from "next/image";
import { Promotion, Faq, Section, PromotionProps } from "../interfaces";

const textData = {
    marqueeText: `
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
        thcard- Limitless Loyalty / thcard- Limitless Loyalty / thcard- Limitless Loyalty /
    `,
    steps: [
        `Click 'Connect' in the top right of the screen.`,
        `Then 'Connect with email' or 'Connect with wallet' 
        (if you have already claimed previous thcard collectibles, the use your existing login)`,
        `Follow the simple steps to confirm your email address (2 minutes)`,
        `Come back to this page and click 'Claim my Digital Collectible'`,
        `Enter your unique code from the packaging you received, then hit 'Claim' (30 seconds wait)`,
        `Then click 'View my Digital Collectible' to see your new collectible in your wallet in Zerion.`,
    ],
};

export default function PromotionTemplate({
    promotion, faq, sections, colorAccents, contractAddress, nftTokenId, openSnackbar,
    login, logout, claimMethod, setPublicAddress, publicAddress, truePublicAddress,
    setLoginType, setEmailAddress, setAmountToClaim, amountToClaim, totalPrice,
    privateKey, setPrivateKey, btnLoading, setBtnLoading, userInfo, loader,
    setLoader, claimedSupply, isDarkMode
}: PromotionProps) {
    // Promotion States
    const [currentPromotion, setCurrentPromotion] = useState<Promotion | undefined>();
    const [currentFaq, setCurrentFaq] = useState<Faq[] | Faq>([]);
    const [currentSections, setCurrentSections] = useState<Section[] | Section>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [socialLogin, setSociaLogin] = useState<boolean>(false);
    const [isExpanded, setIsExpanded] = useState<boolean>(false);
    const [darkMode, setDarkMode] = useState<boolean>(isDarkMode);
    // Web3 States
    const [userTokenId, setUserTokenId] = useState<number | null>(null);
    // Socials Menu States
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [copied, setCopied] = useState<boolean>(false);
    const [walletCopy, setWalletCopy] = useState<boolean>(false);
    const [privateKeyCopy, setPrivateKeyCopy] = useState<boolean>(false);
    const [reveal, setReveal] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState<{ top: number,left: number }>({ top: 0, left: 0 });
    // Hooks
    const address = useAddress();
    const openMenu = Boolean(anchorEl);
    // Media Query Hooks
    const isMobile = useMediaQuery('(max-width: 767px)');
    const isTablet = useMediaQuery('(max-width: 834px)');
    const isMedium = useMediaQuery('(max-width: 1024px)');
    const isLaptop = useMediaQuery('(max-width: 1376px)');

    let loadingBtnStyle = {
        height: "3rem",
        justifyContent: 'space-evenly',
        color: "#000",
        border: "2px solid #5ABB86",
        background: "#5ABB86",
        alignItems: 'center',
        display: 'flex',
        gap: '0.5em',
        position: 'relative',
        borderRadius: 0,
        padding: '0.75em 1.25em',
        paddingInlineStart: '2.25rem',
        paddingInlineEnd: '2.25rem',
        fontSize: '0.75rem',
        fontWeight: '600',
        letterSpacing: '0.5px',
        cursor: "pointer",
        width: isMobile ? '100%' : isMedium || isLaptop || isTablet ? '50%' : '100%'
    };

    useLayoutEffect(() => {
        const updatePosition = () => {
            if (anchorEl) {
                const buttonRect = anchorEl.getBoundingClientRect();
                setMenuPosition({
                    top: buttonRect.bottom,
                    left: buttonRect.left,
                });
            };
        };
        updatePosition();
        window.addEventListener('resize', updatePosition);
        return () => window.removeEventListener('resize', updatePosition);
    }, [anchorEl]);

    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const handleCopyClick = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied((prevCopied: any) => ({ ...prevCopied, [text]: true }));
        } catch (error) {
            console.error('Failed to copy text: ', error);
        }
    };

    useEffect(() => {
        setCurrentPromotion(promotion);
        setCurrentFaq(faq);
        setCurrentSections(sections);
    }, [faq, promotion, sections]);

    useEffect(() => {
        if (address) {
            setOpen(false);
            if (setBtnLoading) {
                setBtnLoading(false);
                setLoader(false);
            };
        };
    }, [address]);

    useEffect(() => {
        if (publicAddress) {
            setSociaLogin(true);
        };
    }, [publicAddress]);
    
    useEffect(() => {
        setReveal(false);
    }, [])

    return (
        <>
            { 
                !address && 
                <LogInModal 
                    open={open} 
                    setOpen={setOpen} 
                    login={login} 
                    setLoginType={setLoginType} 
                    setBtnLoading={setBtnLoading} 
                    setSocialLogin={setSociaLogin} 
                    contractAddress={contractAddress}
                /> 
            }
            {
                currentPromotion &&
                <Grid container sx={{backgroundColor: darkMode ? 'black !important' : 'white !important', display: 'flex', flexDirection: 'column'}}>
                    {/* TOP MARQUEE */}
                    <Marquee gradient={false} speed={40} style={{color: darkMode ? "white" : "black", fontSize: '0.5rem', marginTop: '0.5rem'}}>
                        {textData.marqueeText} 
                    </Marquee>
                    {/* NAVBAR */}
                    <Grid 
                        item 
                        container 
                        sx={{
                            display: 'flex', 
                            flexDirection: 'row',
                            width: '100%', 
                            height: '82px', 
                            p: '1.25rem', 
                            alignItems: 'center', 
                            justifyContent: 'space-between'
                        }}
                    >
                        {/* LEFT - LOGO */}
                        <Image
                            src={process.env.NEXT_PUBLIC_APP_LOGO}
                            alt="THCard Logo"
                            height={34.16} //42
                            width={68.33} //72
                        />
                        {/* RIGHT - CONNECT BUTTON */}
                        <Grid item container sx={{width: 'auto'}}>
                            {
                                socialLogin ? 
                                <Grid 
                                    container
                                    sx={{
                                        display: 'inline-flex',
                                        gap: '1rem',
                                        color: darkMode ? "white" : "black"
                                    }}
                                >
                                    <Grid item>
                                        <Typography
                                            variant="caption"
                                            display="block"
                                            fontWeight="bold"
                                            textTransform="uppercase"
                                        >
                                            CONNECTED
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography
                                            variant="caption"
                                            display="block"
                                            fontWeight="bold"
                                            textTransform="uppercase"
                                        >
                                            •
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography
                                            variant="caption"
                                            display="block"
                                            fontWeight="bold"
                                            textTransform="uppercase"
                                        >
                                            {   
                                                publicAddress &&
                                                publicAddress.substr(0, 5) + 
                                                '...' + 
                                                publicAddress.substr(-4)
                                            }
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography
                                            variant="caption"
                                            display="block"
                                            fontWeight="bold"
                                            textTransform="uppercase"
                                            onClick={(event) => {
                                                setIsExpanded(prevState => !prevState);
                                                setAnchorEl(event.currentTarget);
                                            }}
                                            style={{cursor: 'pointer', color: darkMode ? "white" : "black"}}
                                        >
                                            {
                                                isExpanded ? 
                                                <FaChevronUp 
                                                    style={{color: darkMode ? 'white !important!' : 'black !important'}} 
                                                /> : 
                                                <FaChevronDown 
                                                    style={{color: darkMode ? 'white !important!' : 'black !important'}} 
                                                />
                                            }
                                        </Typography>
                                    </Grid>
                                </Grid> :
                                address ?
                                <ConnectWallet
                                    className="connect-wallet-btn"
                                />
                                :
                                <LoadingButton
                                    style={{
                                        height: "2.5rem",
                                        minWidth: "2.5rem",
                                        fontSize: "12px",
                                        color: "black",
                                        backgroundColor: "#5ABB86",
                                        padding: "1rem",
                                        outline: "none",
                                        cursor: "pointer",
                                        borderRadius: 0
                                    }}
                                    loading={btnLoading}  
                                    loadingIndicator={
                                        <CircularProgress 
                                            color="inherit" 
                                            size={16} 
                                        />
                                    }
                                    onClick={() => {
                                        setBtnLoading(prevState => !prevState);
                                        setOpen(prevState => !prevState);
                                    }}
                                >
                                    
                                    {
                                        !btnLoading || !publicAddress ? 
                                        "CONNECT WALLET" : 
                                        ""
                                    }
                                </LoadingButton>
                            }
                        </Grid>
                        <Menu
                            anchorEl={anchorEl}
                            open={openMenu}
                            onClose={() => {
                                setAnchorEl(null);
                                setIsExpanded(prevState => !prevState);
                                setReveal(false);
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            sx={{
                                '& .MuiList-root': {
                                    padding: '0 !important',
                                },
                                '& .MuiPaper-root': {
                                    borderRadius: 0,
                                    border: '2px solid #5ABB86',
                                    color: 'white !important',
                                    position: 'absolute', 
                                    ...menuPosition,
                                    marginTop: '1rem',
                                }
                            }}
                            disableAutoFocusItem
                            autoFocus={false}
                        >
                            <MenuItem 
                                sx={{
                                    width: isMobile ? '20rem' : '30rem',
                                    height: '18rem',
                                    background: darkMode ? "black !important" : "white !important",
                                    color: darkMode ? "white !important" : "black !important",
                                    padding: "1.25rem",
                                }}
                            >
                                {
                                    socialLogin && publicAddress &&
                                    <Grid container
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: '1rem'
                                        }}
                                    >
                                        {/* TOP SECTION - USER INFO */}
                                        <Grid 
                                            item 
                                            container 
                                            sx={{
                                                display: 'flex', 
                                                flexDirection: 'row',
                                                gap: '1rem',
                                                justifyContent: "space-between"
                                            }}
                                        >
                                            <Grid item>
                                                {   
                                                    /*!userInfo ?
                                                    "":
                                                    `Connected with ${
                                                        userInfo.typeOfLogin.charAt(0).toUpperCase() + 
                                                        userInfo.typeOfLogin.slice(1)
                                                    }`*/
                                                    'CONNECTED'
                                                }
                                            </Grid>
                                            <Grid item>
                                                {/*userInfo && userInfo.email*/}
                                            </Grid>
                                        </Grid>
                                        <Divider 
                                            sx={{
                                                margin: "0 !important", 
                                                backgroundColor:  darkMode ? "white !important" : "black !important", 
                                                height: "2px !important",
                                                opacity: "1 !important",
                                                color: darkMode ? "white !important" : "black !important",
                                                border: "none !important"
                                            }} 
                                        />
                                        {/* MIDDLE SECTION - WALLET AND PRIVATE KEY */}
                                        {/* PUBLIC ADDRESS */}
                                        <Grid 
                                            item 
                                            container 
                                            sx={{display: 'flex', flexDirection: 'column'}}
                                        >
                                            <Grid item sx={{fontSize: "11px"}}>
                                                WALLET ADDRESS
                                            </Grid>
                                            <Grid 
                                                item 
                                                container 
                                                sx={{
                                                    display: "inline-flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "flex-end"
                                                }}
                                            >
                                                <Grid 
                                                    item
                                                    xl={8}
                                                    sx={{fontSize: "12px"}}
                                                >
                                                    {   
                                                        isMobile ?
                                                        publicAddress.substring(0, 16) + 
                                                        '...' + 
                                                        publicAddress.substring(-4) :
                                                        publicAddress
                                                    }
                                                </Grid>
                                                <Grid item xl={0.5}></Grid>
                                                <Grid item xl={2} sx={{fontSize: "12px"}}>
                                                    <Button
                                                        onClick={async () => {
                                                            handleCopyClick(publicAddress)
                                                            setWalletCopy(true);
                                                            await delay(500);
                                                            setWalletCopy(false);
                                                        }}
                                                        sx={{
                                                            color: "black !important",
                                                            backgroundColor: "#5ABB86",
                                                            width: '50% !important',
                                                            height: '1.25rem !important',
                                                            borderRadius: '10px !important',
                                                            fontSize: '0.70rem !important',
                                                            '&:hover': {
                                                                backgroundColor: 'white !important',
                                                                color: 'black !important'
                                                            }
                                                        }}
                                                    >
                                                        {walletCopy ? 'COPIED!' : 'COPY'}
                                                    </Button>
                                                </Grid>
                                                <Grid item xl={1.5} />
                                            </Grid>
                                        </Grid>
                                        {/* PRIVATE KEY */}
                                        <Grid 
                                            item 
                                            container 
                                            sx={{
                                                display: 'flex', 
                                                flexDirection: 'column',
                                                gap: '0.15rem'
                                            }}
                                        >
                                            <Grid item sx={{fontSize: "11px"}}>
                                                PRIVATE KEY
                                            </Grid>
                                            <Grid 
                                                item 
                                                sx={{
                                                    fontSize: "12px",
                                                    color: !reveal && "red !important"
                                                }}
                                            >
                                                {
                                                    reveal ? 
                                                    isMobile ? 
                                                        privateKey.substring(0, 16) + 
                                                        '...' + 
                                                        privateKey.substring(-4) : 
                                                        privateKey :
                                                    'WARNING: NEVER SHARE YOUR PRIVATE KEY'
                                                }
                                            </Grid>
                                            <Grid 
                                                item 
                                                container 
                                                sx={{
                                                    display: "inline-flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    marginTop: '0.10rem'
                                                }}
                                            >
                                                <Grid item xl={2} sx={{fontSize: "12px"}}>
                                                    <Button
                                                        onClick={() => {
                                                            setReveal(prevState => !prevState)
                                                        }}
                                                        sx={{
                                                            color: "black !important",
                                                            backgroundColor: "#5ABB86",
                                                            width: '50% !important',
                                                            height: '1.25rem !important',
                                                            borderRadius: '10px !important',
                                                            fontSize: '0.70rem !important',
                                                            '&:hover': {
                                                                backgroundColor: 'white !important',
                                                                color: 'black !important'
                                                            }
                                                        }}
                                                    >
                                                        {reveal ? 'HIDE' : 'REVEAL'}
                                                    </Button>
                                                </Grid>
                                                <Grid item xl={1} />
                                                <Grid item xl={2} sx={{fontSize: "12px"}}>
                                                    <Button
                                                        onClick={async () => {
                                                            handleCopyClick(privateKey)
                                                            setPrivateKeyCopy(true);
                                                            await delay(500);
                                                            setPrivateKeyCopy(false);
                                                        }}
                                                        sx={{
                                                            color: "black !important",
                                                            backgroundColor: "#5ABB86",
                                                            width: '50% !important',
                                                            height: '1.25rem !important',
                                                            fontSize: '0.70rem !important',
                                                            borderRadius: '10px !important',
                                                            '&:hover': {
                                                                backgroundColor: 'white !important',
                                                                color: 'black !important'
                                                            }
                                                        }}
                                                    >
                                                        {privateKeyCopy ? 'COPIED!' : 'COPY'}
                                                    </Button>
                                                </Grid>
                                                <Grid item xl={7} />
                                            </Grid>
                                        </Grid>
                                        <Divider 
                                            sx={{
                                                margin: "0 !important", 
                                                backgroundColor: darkMode ? "white !important" : "black !important",
                                                height: "2px !important",
                                                opacity: "1 !important",
                                                color: darkMode ? "white !important" : "black !important",
                                                border: "none !important"
                                            }} 
                                        />
                                        {/* BOTTOM SECTION - LOG OUT BUTTON */}
                                        <Grid 
                                            item 
                                            container 
                                            sx={{
                                                display: "inline-flex",
                                                justifyContent: "space-between",
                                                alignItems: "center"
                                            }}
                                        >
                                            <Grid item xl={4} sx={{fontSize: "12px"}}>
                                                <Button
                                                    onClick={() => {
                                                        logout();
                                                        setUserTokenId(null);
                                                        setPrivateKey(null);
                                                        console.log("Logged Out Successfully!");
                                                        setSociaLogin(false);
                                                        setOpen(false);
                                                        setBtnLoading(false);
                                                        setAnchorEl(null);
                                                        setIsExpanded(prevState => !prevState);
                                                    }}
                                                    sx={{
                                                        color: "black !important",
                                                        backgroundColor: "#5ABB86",
                                                        width: '50% !important',
                                                        height: '1.5rem !important',
                                                        fontSize: '0.70rem !important',
                                                        borderRadius: '10px !important',
                                                        '&:hover': {
                                                            backgroundColor: 'white !important',
                                                            color: 'black !important'
                                                        }
                                                    }}
                                                >
                                                    SIGN OUT
                                                </Button>
                                            </Grid>
                                            <Grid item xl={8} />
                                        </Grid>
                                    </Grid>
                                }
                            </MenuItem>
                        </Menu>
                    </Grid >
                    {/* BODY */}
                    { 
                        isMobile || isTablet || isMedium || isLaptop ? 
                        <Grid item container sx={{width: '100%', height: 'auto', justifyContent: 'center', p: '2rem'}}>
                            <Grid item xl={3} />
                            {/* NFT MEDIA */}
                            <Grid item xl={6}>
                                <img
                                    src={promotion.claimImage}
                                    alt="THCard Logo"
                                    style={{ 
                                        height: "20rem", 
                                        width: "20rem"
                                    }}
                                />
                            </Grid>
                            <Grid item xl={3} />
                        </Grid> : 
                        <></>
                    }
                    <Grid item container sx={{width: '100%', p: '1rem', height: 'auto'}}>
                        <Grid item xl={2} />
                        {/* LEFT - INFO */}
                        <Grid item container xl={3} sx={{width: '100%', height: 'auto'}}>
                            {/* TOP - NFT INFO */}
                            <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem'}}>
                                {/* TOP - TITLE */}
                                <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem'}}>
                                    <Typography  
                                        variant={isMobile ? "h3" : "h2"} 
                                        fontWeight="bold" 
                                        sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}
                                    >
                                        {currentPromotion.title.toUpperCase()}
                                    </Typography>
                                    <Typography 
                                        variant={isMobile ? "h4" : "h3"} 
                                        fontWeight="bold" 
                                        sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}
                                    >
                                        {currentPromotion.subtitle.toUpperCase()}
                                    </Typography>
                                </Grid>
                                {/* MIDDLE - TEXT */}
                                <Grid 
                                    item 
                                    container 
                                    sx={{
                                        display: 'flex', 
                                        flexDirection: 'column', 
                                        alignSelf: 'center', 
                                        marginBottom: '2rem', 
                                        gap: '1rem', 
                                        width: isMobile ? '100%' : isMedium || isLaptop || isTablet ? '50%' : '100%'
                                    }}
                                >
                                    <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                        {currentPromotion.claimTitle}
                                    </Typography>
                                    <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                        {currentPromotion.claimText}
                                    </Typography>
                                    <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                        {currentSections[0].content.replace(/<\/?p>|<\/?h6>|<p><br><\/p>/g, '')}
                                    </Typography>
                                    {/* DRUG DISCLAIMER */}
                                    <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word', fontWeight: "bold"}}>
                                        {
                                            `This NFT does not contain actual cannabis and is purely digital. It is intended for 
                                            collectible purposes only and does not promote or encourage the use of illegal drugs`
                                        }
                                    </Typography>
                                </Grid>
                                {/* BOTTOM - CLAIM BUTTON */}
                                <Grid 
                                    item 
                                    container 
                                    sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem', alignContent: 'center', alignItems: 'center'}}
                                >
                                    {
                                        !truePublicAddress ? 
                                        <LoadingButton
                                            color="secondary"
                                            size='large'
                                            fullWidth
                                            sx={loadingBtnStyle}
                                            disabled
                                        >
                                            CONNECT YOUR WALLET IN ORDER TO CLAIM YOUR NFT
                                        </LoadingButton> :
                                        <>
                                            {
                                                truePublicAddress && claimedSupply && claimedSupply > 0 ?
                                                <LoadingButton
                                                    color="secondary"
                                                    size='large'
                                                    fullWidth
                                                    sx={{
                                                        ...loadingBtnStyle,
                                                        backgroundColor: darkMode ? "black !important" : "white !important",
                                                        color: "white !important",
                                                    }}
                                                    onClick={
                                                        () => window.open(`https://app.zerion.io/${truePublicAddress}/nfts`)
                                                    }
                                                >
                                                    VIEW MY DIGITAL COLLECTIBLE
                                                </LoadingButton> :
                                                <LoadingButton
                                                    loading={btnLoading}
                                                    sx={loadingBtnStyle}
                                                    onClick={() => claimMethod()}
                                                >
                                                    {btnLoading ? "" : "CLICK HERE TO CLAIM YOUR NFT" }
                                                </LoadingButton>
                                            }
                                            <Grid 
                                                item 
                                                container 
                                                sx={{
                                                    display: 'inline-flex', 
                                                    width: isMobile ? '70%' : isMedium || isLaptop || isTablet ? '50%' : '100%', 
                                                    justifyContent: 'space-between',
                                                    paddingLeft: isMobile ? '1rem' : isTablet ? 0 : isMedium ? '5rem' : isLaptop ? '6rem' : '1.5rem',
                                                    paddingRight: isMobile ? '1rem' : isTablet ? 0 : isMedium ? '5rem' : isLaptop ? '6rem' : '1.5rem'
                                                }}
                                            >
                                                {/* LEFT - TIME LEFT */}
                                                <Typography 
                                                    variant={"h6"} 
                                                    sx={{fontSize: '0.75rem', textAlign: 'left', color: 'white !important', wordBreak: 'break-word'}}
                                                >
                                                    TIME LEFT TO CLAIM
                                                </Typography>
                                                <Typography 
                                                    variant={"h6"} 
                                                    sx={{fontSize: '0.75rem', textAlign: 'right', color: 'white !important', wordBreak: 'break-word'}}
                                                >
                                                    01:23:43
                                                </Typography>
                                                {/* RIGHT - TIMER */}
                                            </Grid>
                                        </>
                                    }
                                </Grid>
                            </Grid>
                            {/* MIDDLE - HOW IT WORKS */}
                            <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem'}}>
                                <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '1rem'}}>
                                    <Typography variant={"h3"} sx={{textAlign: 'center', color: 'white !important', wordBreak: 'break-word'}}>
                                        HOW IT WORKS
                                    </Typography>
                                </Grid>
                            </Grid>
                            {/* STEPS */}
                            <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem'}}>
                                {
                                    textData.steps.map((s, key) => {
                                        return (
                                            <Grid 
                                                key={key} 
                                                item 
                                                container 
                                                sx={{
                                                    display: 'flex', 
                                                    flexDirection: 'column', 
                                                    alignSelf: 'center', 
                                                    marginBottom: '2rem', 
                                                    width: isMobile ? '100%' : isMedium || isLaptop || isTablet ? '50%' : '100%'
                                                }}
                                            >
                                                <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                                    {key+1}
                                                </Typography>
                                                <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                                    {s}
                                                </Typography>
                                            </Grid>
                                        )
                                    })
                                }
                                {/* 
                                    PS: We suggest downloading Zerion and using this as your wallet for the time being whilst we build our infrastructure.
                                */}
                            </Grid>
                            {/* BOTTOM - FAQ */}
                            <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem'}}>
                                <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '1rem'}}>
                                    <Typography variant={"h3"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                        FAQ
                                    </Typography>
                                </Grid>
                            </Grid>
                            {/* ACCORDION */}
                            <Grid item container sx={{display: 'flex', flexDirection: 'column', marginBottom: '2rem', gap: '1rem', color: darkMode ? 'white !important' : 'black !important'}}>
                                <Accordion allowZeroExpanded style={{minWidth: '100%', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                                {
                                    currentFaq && Array.isArray(currentFaq) && currentFaq.map((f, key) => {
                                        return (
                                            <AccordionItem key={key} style={{width: '100%'}}>
                                                <AccordionItemHeading>
                                                    <AccordionItemButton style={{width: '100%', cursor: 'pointer'}}>
                                                        <Typography variant={"h6"} sx={{textAlign: 'center', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word'}}>
                                                            + {f.question}
                                                        </Typography>
                                                    </AccordionItemButton>
                                                </AccordionItemHeading>
                                                <AccordionItemPanel>
                                                    <Typography 
                                                        variant={"h6"} 
                                                        sx={{textAlign: 'left', color: darkMode ? 'white !important' : 'black !important', wordBreak: 'break-word', mt: '1rem', mb: '1rem'}}
                                                    >
                                                        {f.response}
                                                    </Typography>
                                                </AccordionItemPanel>
                                            </AccordionItem>
                                        )
                                    })
                                }
                                </Accordion>
                            </Grid>
                        </Grid>
                        {/* CENTER - DIVIDER */}
                        <Grid item xl={1} />
                        {/* RIGHT - MEDIA */}
                        <Grid item container xl={4} sx={{width: '100%', height: 'auto', justifyContent: 'center', p: '2rem'}}>
                            {/* NFT MEDIA */}
                            <img
                                src={currentPromotion.claimImage}
                                alt="THCard Logo"
                                style={{ 
                                    height: "50%", 
                                    position: 'fixed', // Set position to fixed
                                    display: isMobile || isTablet || isMedium || isLaptop ? 'none' : 'block'
                                }}
                            />
                        </Grid>
                        <Grid item xl={2} />
                    </Grid>
                    {/* FOOTER */}
                    <Grid item container>
                        <Grid item xl={2} />
                        <Grid item container xl={8} sx={{display: 'flex', flexDirection: 'column'}}>
                            {/* DIVIDER */}
                            <Divider 
                                sx={{width: '100%', backgroundColor: darkMode ? 'black !important' : 'white !important', color: darkMode ? 'white !important' : 'black !important', border: 'none', opacity: 1, height: '1px', mb: "1rem"}} 
                            />
                            {/* T&A - MORE INFO */}
                            <Grid item container sx={{display: 'inline-flex', justifyContent: 'center'}}>
                                <Grid item xl={4} />
                                <Grid item container xl={4} sx={{display: 'inline-flex', justifyContent: 'space-evenly'}}>
                                    <Link href="/privacy">
                                        <Typography 
                                            variant={"h6"} 
                                            sx={{textAlign: 'left', color: darkMode ? 'white !important' : 'black !important', fontSize: '0.85rem'}}
                                        >
                                            PRIVACY POLICY
                                        </Typography>
                                    </Link>
                                    <Typography variant={"h6"} sx={{textAlign: 'left', color: darkMode ? 'white !important' : 'black !important', fontSize: '0.85rem'}}>
                                        -
                                    </Typography>
                                    <Link href="/terms">
                                        <Typography 
                                            variant={"h6"} 
                                            sx={{textAlign: 'left', color: darkMode ? 'white !important' : 'black !important', fontSize: '0.85rem'}}
                                        >
                                            TERMS & CONDITIONS
                                        </Typography>
                                    </Link>
                                </Grid>
                                <Grid item xl={4} />
                            </Grid>
                            {/* COPYRIGHT */}
                            <Typography 
                                variant={"h6"} 
                                sx={{
                                    display: "inline-flex", 
                                    textAlign: 'center', 
                                    alignContent: "center", 
                                    justifyContent: "center", 
                                    alignItems: "center", 
                                    color: darkMode ? 'white !important' : 'black !important', 
                                    fontSize: '0.75rem', 
                                    mt: '1rem'
                                }}
                            >
                                {`@${new Date().getFullYear()} -`}
                                <Link 
                                    href="https://prezano.com/" 
                                    target="blank" 
                                    style={{marginLeft: "0.25rem", color: "inherit"}}
                                >
                                    {` PREZANO IT SOLUTIONS`}
                                </Link>
                            </Typography>
                        </Grid> 
                        <Grid item xl={2} />
                    </Grid>
                    <CookieConsent 
                        style={{ 
                            background: "#060b0c", 
                            borderTop: "1px solid #5ABB86", 
                            fontSize: '14px' 
                        }} 
                        buttonStyle={{ 
                            color: "black", 
                            background: "#5ABB86" 
                        }}
                    >
                        <Typography sx={{display: "inline-flex", gap: "0.25rem", fontSize: '14px'}}>
                            This website uses cookies to enhance the user experience.
                            <Link href="/privacy">
                                <Typography 
                                    sx={{ 
                                        color: "#5ABB86", 
                                        cursor: "pointer", 
                                        fontSize: '14px', 
                                        outline: 'none',
                                        }}
                                    //target="_blank"
                                >
                                    View privacy policy.
                                </Typography>
                            </Link>
                        </Typography>
                    </CookieConsent>
                    {/* BOTTOM MARQUEE */}
                    <Marquee gradient={false} speed={40} style={{color: "white", fontSize: '8px', marginTop: '1rem'}}>
                        {textData.marqueeText} 
                    </Marquee>
                </Grid>
            }
        </>
    );
};
