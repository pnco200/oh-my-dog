import { Box, Button, Grid, Modal, Typography, useMediaQuery } from "@mui/material";
import { ConnectWallet } from "@thirdweb-dev/react";
import { LoginModalProps } from "../interfaces";

export default function LogInModal({ 
    open, setOpen, setBtnLoading, login, setLoginType, setSocialLogin, contractAddress 
}: LoginModalProps) {
    const isMobile = useMediaQuery('(max-width: 767px)');
    const isTablet = useMediaQuery('(max-width: 834px)');
    const isMedium = useMediaQuery('(max-width: 1024px)');
    const isLaptop = useMediaQuery('(max-width: 1376px)');

    let modalStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: isMobile ? '18rem' : '32rem',
        height: 'auto',
        bgcolor: 'rgba(0, 0, 0, 1)',
        border: '2px solid #5ABB86',
        boxShadow: 24,
        p: 4,
        borderRadius: '1.25rem',
    };

    return (
        <Modal open={open}>
            <Box sx={modalStyle}>
                <Grid container sx={{display: 'inline-flex', justifyContent: "flex-end"}}>
                    <Typography 
                        style={{alignSelf: 'left', cursor: "pointer"}} 
                        variant="h6" 
                        fontWeight="bold" 
                        color="white"
                        onClick={() => {
                            setOpen(false);
                            setBtnLoading(false);
                        }}
                    >
                        X
                    </Typography>
                </Grid>
                <Grid container sx={{height: "100%"}}>
                    <Grid item xl={1} />
                    {/* MAIN CONTAINER - COLUMN AT CENTER OF BOX */}
                    <Grid item container 
                        xl={10} 
                        sx={{
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '1rem', 
                            textAlign: 'justify',
                            alignContent: isMobile && 'center',
                            alignItems: isMobile && 'center',
                        }}
                    >
                        { /* LOGO */}
                        <Grid item sx={{display: 'flex', justifyContent: 'center'}}>
                            <img
                                src={process.env.NEXT_PUBLIC_APP_LOGO}
                                alt="THCard Logo"
                                style={{ 
                                    height: isMobile ? "6rem" : "8rem", 
                                    width: 'auto'
                                }} 
                            />
                        </Grid>
                        { /* TITLE */}
                        <Grid item>
                            <Typography 
                                style={{
                                    alignSelf: 'left',
                                    fontSize: isMobile ? '1.25rem' : '2.5rem',
                                    paddingLeft: isMobile ? 0 : isTablet || isMedium || isLaptop ? "2rem" : 0,
                                }} 
                                variant="h2" 
                                fontWeight="bold" 
                                mb="5px" 
                                color="white"
                            >
                                SIGN IN
                            </Typography>
                        </Grid>
                        { /* SUBTITLE */}
                        <Grid item>
                            <Typography 
                                style={{
                                    alignSelf: 'left', 
                                    fontSize: isMobile ? "0.85rem" : "1rem",
                                    paddingLeft: isMobile || isTablet || isMedium || isLaptop ? "2rem" : 0,
                                    paddingRight: isMobile || isTablet || isMedium || isLaptop ? "2rem" : 0,
                                }} 
                                variant="h4" 
                                fontWeight="bold" 
                                mb="5px" 
                                color="white"
                            >
                                If you have already claimed previous THCard collectibles, 
                                then use your existing login.
                            </Typography>
                        </Grid>
                        { /* TOP BUTTON - CONNECT WITH SOCIALS */}
                        <Grid item>
                            <Box 
                                sx={{ 
                                    display: 'flex', 
                                    alignSelf: 'center', 
                                    marginTop: '1rem', 
                                    marginBottom: '1rem',
                                    justifyContent: 'center'
                                }}
                            >
                                <Button
                                    sx={{
                                        height: "3.125rem",
                                        width: isMobile ? 'auto' : isTablet || isMedium || isLaptop ? "80%" : "100%",
                                        color: "black",
                                        fontSize: "0.75rem",
                                        backgroundColor: "#5ABB86",
                                        border: "0",
                                        borderRadius: "0",
                                        outline: "none",
                                        "&:hover": {
                                            backgroundColor: "transparent", 
                                            opacity: "1", 
                                            border: "1px solid #5ABB86",
                                            transform: "none" 
                                        }
                                    }}
                                    variant="outlined"
                                    onClick={
                                        async() => {
                                            setOpen(false);
                                            setBtnLoading(false);
                                            await login()
                                            setLoginType("mail");
                                            setSocialLogin(true);
                                        }
                                    }
                                >
                                    CONNECT WITH EMAIL
                                </Button>
                            </Box>
                        </Grid>
                        {/* OR DIVIDER */}
                        <Grid item sx={{display: 'flex', justifyContent: 'center'}}>
                            <Grid 
                                container 
                                sx={{ 
                                    display: 'flex', 
                                    alignSelf: 'center', 
                                    justifyContent: 'center',
                                    width: isMobile ? 'auto' : '27rem', 
                                    gap: isMobile ? '1rem' : isTablet ? '2rem' : 'none'
                                }}
                            >
                                {/* LEFT LINE */}
                                <Grid item xl={5} sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box 
                                        sx={{ 
                                            width: isMobile ? '5rem' : isTablet ? '10rem' :' 100%', 
                                            height: '1px', 
                                            backgroundColor: 'white !important' 
                                        }} 
                                    />
                                </Grid>
                                {/* CENTER TEXT */}
                                <Grid 
                                    item 
                                    xl={2} 
                                    sx={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: "center"
                                    }}
                                >
                                    <Typography 
                                        style={{ alignSelf: 'center', fontSize: '0.75rem' }} 
                                        variant="h6" 
                                        fontWeight="bold" 
                                        mb="5px" 
                                        color="white"
                                    >
                                        OR
                                    </Typography>
                                </Grid>
                                {/* RIGHT LINE */}
                                <Grid item xl={5} sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box 
                                        sx={{ 
                                            width: isMobile ? '5rem' : isTablet ? '10rem' :' 100%', 
                                            height: '1px', 
                                            backgroundColor: 'white !important'
                                        }} 
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                        {/* BOTTOM BUTTON - CONNECT WITH WALLET */}
                        <Grid item sx={{display: 'flex', justifyContent: 'center'}}>
                            <Box 
                                sx={{ 
                                    display: 'flex', 
                                    alignSelf: 'center', 
                                    marginTop: '1rem', 
                                    marginBottom: '1rem', 
                                    width: isMobile ? 'auto' : isTablet || isMedium || isLaptop ? "80%" : "100%", //"27rem",
                                }}
                            >
                                <ConnectWallet
                                    btnTitle="CONNECT WITH WALLET"
                                    className={isMobile ? 'web3button-mobile' : "web3button"}
                                />
                            </Box>
                        </Grid>
                        { /* DISCLAIMER */}
                        <Grid item>
                            <Box 
                                sx={{
                                    position: 'relative', 
                                    bottom: "1rem", 
                                    left: 0, 
                                    right: 0, 
                                    paddingTop: '1rem',
                                    paddingBottom: '1rem'
                                }}
                            >
                                <Typography 
                                    style={{
                                        alignSelf: 'left', 
                                        fontSize: isMobile ? "0.65rem" : "0.75rem",
                                        paddingLeft: isMobile || isTablet || isMedium || isLaptop ? "2rem" : 0,
                                        paddingRight: isMobile || isTablet || isMedium || isLaptop ? "2rem" : 0,
                                    }} 
                                    variant="h4" 
                                    fontWeight="bold" 
                                    mb="5px" 
                                    color="white"
                                >
                                    This site is protected by reCAPTCHA and the Google 
                                    Privacy Policy and Terms of Service apply. 
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid item xl={1}></Grid>
                </Grid>
            </Box>
        </Modal>
    );
};
