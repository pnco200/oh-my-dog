import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Grid, TextField, Typography, Snackbar, Alert, AlertColor, useMediaQuery, Button } from '@mui/material';
import { useForm } from "react-hook-form";
import { validations } from '../../utils/index';
import { AuthContext } from '../../context';
import Cookies from 'js-cookie';
import jwt_decode from "jwt-decode";
import { LoadingButton } from '@mui/lab';
import axios from 'axios';
import { Header } from '../../components/Header';
import { MainButton } from '../../components/MainButton';
import Loader from '../../components/Loader';



export default function UserPage() {

    const router = useRouter();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    useEffect(() => {
        router.push('/user/menu')
    }, []);
        



    return (
        <>
            <Loader open={loadingPage}></Loader>

        </>
    )
};