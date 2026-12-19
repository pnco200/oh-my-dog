import React, { useState } from "react";
import { CHAIN_CONFIG_TYPE } from "../services/web3/config/chainConfig";
import { WEB3AUTH_NETWORK_TYPE } from "../services/web3/config/web3AuthNetwork";
import { getSafeChainConfig, getSafeNetworkConfig } from "../services/envs/typeSafe";
import Head from 'next/head';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import './App.css'
import { AuthProvider } from "../context";


const outerTheme = createTheme({
    palette: {
        primary: {
            main: green[50],
        },
    },
});

function MyApp({ Component, pageProps }: any) {

    return (
            <AuthProvider>
                <ThemeProvider theme={outerTheme}>
                    <Head>
                        <title>OhMyDog!</title>
                    </Head>
                    <Component {...pageProps}/>
                </ThemeProvider>
            </AuthProvider>
    );
};

export default MyApp;
