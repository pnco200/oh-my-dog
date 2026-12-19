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
    
    const {checkRole} = useContext(AuthContext);
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(true);
    const [rol, setRol] = useState<String>("");
    const router = useRouter();
   
    const [snackbarMessage, setSnackbarMessage] = useState<string>();
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();


    function openSnackbar(message: string, severity: AlertColor) {
        setSnackbarMessage(message)
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };

    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if(!res){
                setRol("Visitor");
            } else if(res.includes("Admin")){
                router.push("/admin/menu")
            } else{
                setRol("User")
            }
            setLoading(false);
        })()
    }, [])
        
    const ViewTurnos = () => {
        router.push('/user/turnos');
     };

    const ViewAdopciones = () => {
       router.push('/user/adopcion');
    };

    const ViewDonaciones = () => {
        router.push('/user/donaciones');
    }
    
    const ViewGuarderias = () => {
        router.push('/user/guarderias');
    }

    const ViewPaseadores = () => {
        router.push('/user/paseadores');
    }

    const ViewBusquedaPerdida = () => {
        router.push('/user/busquedaPerdida');
    }
 
    const ViewCruza = () => {
        router.push('/user/cruza');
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
            {
                loading ?
                    <>
                        <Loader open={loadingPage}></Loader>

                    </>
                    :
                    <>
                        <div>
                            <Header
                                rol={rol == "Visitor" ? "User" : rol}
                            />
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '75vh',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '2rem',
                                    maxWidth: '600px',
                                    padding: '0 1rem',
                                    width: '100%',
                                }}
                            >
                                <div style={{ display: 'flex', gap: '2rem' }}>
                                    <MainButton text="Busqueda/Pérdida" isLoading={false} onClickButton={ViewBusquedaPerdida} />
                                    <MainButton text="Turnos" isLoading={false} onClickButton={ViewTurnos} disabled={rol == "Visitor" ? true : false}/>
                                    <MainButton text="Adopción" isLoading={false} onClickButton={ViewAdopciones}/>
                                </div>

                                <div style={{ display: 'flex', gap: '2rem' }}> 
                                    <MainButton text="Cruzas" isLoading={false} onClickButton={ViewCruza} disabled={rol == "Visitor" ? true : false}/>
                                    <MainButton text="Campañas de Donación" isLoading={false} onClickButton={ViewDonaciones}/>
                                    <MainButton text="Guarderías" isLoading={false} onClickButton={ViewGuarderias} />
                                    <MainButton text="Paseadores" isLoading={false} onClickButton={ViewPaseadores} />
                                </div>
                            </div>
                        </div>

                    </>
            }
        </>
    )
};