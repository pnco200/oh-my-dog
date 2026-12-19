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
import Loader from '../../components/Loader';
import { MainButton } from '../../components/MainButton';
type FormData = {
    email: string,
    password: string,
};

let mainDivStyles: object = {
    padding: 0,
    margin: 0,
    minHeight: '100vh', 
    background: 'url(../login-background.png)',
    backgroundSize: 'cover',
    mixBlendMode: 'multiply',
    paddingBottom: '2rem'
};

let logModalStyles: object = {
    width: '20rem',
    height: '35rem',
    background: '#FFFFFF',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '6rem',
    marginBottom: '2rem',
};

let titleStyles: object = {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: '2.375rem',
    fontStyle: 'bolder',
    lineHeight: '101%',
    paddingTop: '2rem',
    fontFamily: "Archivo",
};

let titleStylesMobile: object = {
    ...titleStyles,
    fontSize: '1.875rem'
};

let loginBtnStyle: object = {
    fontFamily: 'Archivo',
    width: '100%',
    height: '2.813rem',
    background: '#FF3F46',
    color: 'white',
    borderRadius: '0.375rem',
    marginTop: '1rem',
    outline: 'none',
    border: 'none',
    ':hover': {
        bgcolor: '#FF3F46',
        color: 'white',
    },
};

let signUpCont: object = {
    display: 'inline-flex',
    flexDirection: 'row',
    marginTop: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
};

let signUpButtonMobileStyle: object = {
    display: 'flex',
    justifyContent: 'flex-end'
};

export default function HolaPage() {
    const [valor, setValor] = useState<number>(3);
    const [holas, setHolas] = useState<any>();

    const [role, setRole] = useState<string>();


    const [snackbarMessage, setSnackbarMessage] = useState<string>();
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();


    const [loading, setLoading] = useState<boolean>(false);
    const [loadingPage, setLoadingPage] = useState<boolean>(true);


    function openSnackbar(message: string, severity: AlertColor) {
        setSnackbarMessage(message)
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };


    useEffect(() => {
        console.log("Se llamo al use effect porque se modifico holas");
        console.log(holas);
    }, [holas]);

    useEffect(() => {
        console.log("Se llamo al use effect porque se meodifico holas o valor");
    }, [holas, valor]);     

    useEffect(() => {
        console.log("Esto se deberia llamar una sola vez al inicializar la pagina y nunca mas");
    }, []);    

    useEffect(() => {
        // declare the data fetching function
        const fetchData = async () => {
          await delay(3000);
          setLoadingPage(false);
        }
      
        // call the function
        fetchData()
          // make sure to catch any error
          .catch(console.error);
      }, [])
  
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

      async function hola(){
            setLoading(true);
            await delay(3000);
            if(1==1){
                setLoading(false);
                openSnackbar("Warning! 1 tiene que ser igual a uno", "info");
                return;
            }
            setLoading(false);
            openSnackbar("Success!!", "success");
        }
    return (
        <>
        {
                snackbarOpen &&
                <Snackbar
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={snackbarOpen}
                    autoHideDuration={3000}
                    onClose={() => setSnackbarOpen(false)}
                >
                    <Alert severity={snackbarSeverity} variant="filled">
                        {snackbarMessage}
                    </Alert>
                </Snackbar>
        }
            <Loader open={loadingPage}></Loader>
            <MainButton isLoading={loading} text='Prueba Button' onClickButton={hola} />

            <Button onClick={() => setValor(10)}>
            Button 2
            </Button>

            El numero vale ${valor}
            { 
                holas ? 
                
                <h1> {holas.name}</h1>
                
                :

                <h1> Nombre esta vacio</h1>


            }
        </>
    )
};