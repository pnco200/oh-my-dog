import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { Alert, AlertColor, Grid, Snackbar, TextField, Typography } from '@mui/material';
import { AuthContext } from '../../context';
import { useForm } from "react-hook-form";
import { validations } from '../../utils/index';
import { LoadingButton } from '@mui/lab';
import { useRouter } from 'next/router';
import axios from 'axios';
import logo1 from '../../public/Logo1-removebg-preview.png';
import Image from 'next/image';
import 'react-phone-input-2/lib/style.css'
import { Header } from '../../components/Header';
import Loader from '../../components/Loader';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateField } from '@mui/x-date-pickers';

type FormData = {
    name: string,
    location: string,
    contact: string,
};

let mainDivStyles: object = {
    padding: 0,
    minHeight: '100vh',
    margin: 0,
    backgroundSize: 'cover',
    paddingBottom: '5rem'
};

let signModalStyles: object = {
    width: '20rem',
    height: '33rem',
    background: 'white',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '4rem',
    fontFamily: 'Archivo',
};

let registerBtnStyle: object = {
    width: '100%',
    height: '2.813rem',
    background: '#472c1b',
    color: 'white',
    borderRadius: '0.375rem',
    marginTop: '1rem',
    outline: 'none',
    border: 'none',
    fontSize: '1rem',

    ':hover': {
        bgcolor: '#94ccdc',
        color: 'white',
    },
};

let formStyle: object = {
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};



const paseadores = () => {
    const router = useRouter();
    const { checkRole } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    const [loadingRegister, setLoadingRegister] = useState<boolean>(false);
    const [diaInicio, setDiaInicio] = useState<any>();
    const [diaFin, setDiaFin] = useState<any>();

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (!res) {
                router.push("/auth/login");
            } else if (!res.includes("Admin")) {
                router.push("/user/menu");
            }
            setLoadingPage(false);
        })()
    }, [])

    const onRegister = async ({ name, location, contact }: FormData) => {
        setLoadingRegister(true);

        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/createWalker", { name, location, contact});
            setSnackbarMessage("Paseador agregado con exito!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            delay(1000);
            router.reload();
            setLoadingRegister(false);
        } catch (error) {
            if (error.response) {
                setLoadingRegister(false);
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingRegister(false);

            }
        }
        setLoadingRegister(false);
    };

    return (
        <>
            <Loader open={loadingPage}></Loader>

            <Header rol='admin' />
            {
                snackbarOpen &&
                <div>
                    <Snackbar
                        anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'center'
                        }}
                        open={snackbarOpen}
                        autoHideDuration={3000}
                        onClose={() => setSnackbarOpen(false)}>
                        <Alert severity={snackbarSeverity} variant="filled">{snackbarMessage}</Alert>
                    </Snackbar>
                </div>
            }
            <Grid container sx={mainDivStyles}>
                <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
                <Grid item xs={10} sm={10} md={8} lg={6} xl={4} sx={signModalStyles}>
                    <form onSubmit={handleSubmit(onRegister)} noValidate style={formStyle}>
                        <Grid container>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} sx={{ position: 'relative', left: '40%', top: '10%' }}>
                                <Image src={logo1} alt="Image" width={120.75} height={98.7} />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Nombre completo del paseador"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('name', {
                                        required: 'Se requiere un nombre completo',
                                    })}
                                    error={!!errors.name}
                                    helperText={errors.name?.message}

                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Zona de Trabajo"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('location', {
                                        required: 'Se requiere una zona de trabajo',

                                    })}
                                    error={!!errors.location}
                                    helperText={errors.location?.message}
                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Contacto"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('contact', {
                                        required: 'Se requiere informacion de contacto'
                                    })}
                                    error={!!errors.contact}
                                    helperText={errors.contact?.message}
                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <LoadingButton
                                    type="submit"
                                    color="secondary"
                                    size='large'
                                    fullWidth
                                    sx={registerBtnStyle}
                                    loading={loadingRegister}
                                >
                                    Registrar Paseador
                                </LoadingButton>
                            </Grid>
                        </Grid>
                    </form>
                </Grid>
                <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
            </Grid>
        </>
    )
};
export default paseadores;