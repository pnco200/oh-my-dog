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



export default function AdminPage() {
    
    const {checkRole} = useContext(AuthContext);
    const [rol, setRol] = useState<String>();
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    
    const [snackbarMessage, setSnackbarMessage] = useState<string>();
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();

    const [usersLoaded, setUsersLoaded] = useState<boolean>(true);

    function openSnackbar(message: string, severity: AlertColor) {
        setSnackbarMessage(message)
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };
    
    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if(!res){
                router.push("/auth/login");
            } else if(!res.includes("Admin")){
                router.push("/user/menu")
            } else{
                setRol("Admin")
            }
            await fetchUsuarios()
            setLoading(false);
        })()
    }, [])
   
    const fetchUsuarios = async () => {
        try {
            const response = await axios.get("http://localhost:3000/ing/auth/getAllUsers");
            if(response.data.body.length == 0){
                setUsersLoaded(false);
            }else{
                setUsersLoaded(true);
            }
        }
        catch (error) {
            setUsersLoaded(false);
            return null
        }
    };

    const administrarPerros = () => {
        if(usersLoaded){
            router.push('/admin/perros')
        } else {
            setSnackbarMessage('No hay usuarios cargados en el sistema');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
        }
    }

    return (
        <Grid>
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
                        <Grid>
                            <Header
                                rol={rol}
                            />
                        </Grid>
                        <Grid
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '75vh',
                            }}
                        >
                            <Grid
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
                                <Grid style={{ display: 'flex', gap: '2rem' }}>
                                    <MainButton text="Registrar Cliente" isLoading={false} onClickButton={() => {router.push('/admin/register')}}/>
                                    <MainButton text="Administrar Perros" isLoading={false} onClickButton={() => administrarPerros()}/>
                                    <MainButton text="Agregar Guarderia" isLoading={false} onClickButton={() => {router.push('/admin/guarderias')}}/>
                                </Grid>
                                <Grid style={{ display: 'flex', gap: '2rem' }}>
                                    <MainButton text="Cruzas" isLoading={false} onClickButton={() => {router.push('/admin/cruzas')}} />
                                    <MainButton text="Administrar Campañas de Donacion" isLoading={false} onClickButton={() => {router.push('/admin/donaciones')}}/>
                                    <MainButton text="Administrar Agenda" isLoading={false} onClickButton={() => {router.push('/admin/agenda')}}/>
                                    <MainButton text="Agregar Paseadores" isLoading={false} onClickButton={() => {router.push('/admin/paseadores')}} />
                                </Grid>
                            </Grid>
                        </Grid>

                    </>
            }
        </Grid>
    )
};