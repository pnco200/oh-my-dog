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
    title: string,
    description: string,
    motive: string,
    contact: string,
    //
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
    height: '50rem',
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



const donaciones = () => {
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

    const onRegister = async ({ title, description, motive, contact }: FormData) => {
        setLoadingRegister(true);
        let currentDate = new Date(new Date().setHours(0, 0, 0, 0));
        if (!diaInicio) {
            setSnackbarMessage('Asegurese de ingresar una fecha de inicio');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingRegister(false);
            return;
        }
        if (!diaFin) {
            setSnackbarMessage('Asegurese de ingresar una fecha de fin');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingRegister(false);
            return;
        }
        const startDate: Date = diaInicio.toDate();
        const finishDate: Date = diaFin.toDate();

        if (startDate < currentDate) {
            setSnackbarMessage('Asegurese de ingresar una fecha valida');
            setSnackbarSeverity("info");
            setSnackbarOpen(true);
            setLoadingRegister(false);
            return;
        }
        if (finishDate < currentDate) {
            setSnackbarMessage('Asegurese de ingresar una fecha valida');
            setSnackbarSeverity("info");
            setSnackbarOpen(true);
            setLoadingRegister(false);
            return;
        }
        if(finishDate < startDate){
            setSnackbarMessage('La fecha de fin es menor a la fecha de inicio');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingRegister(false);
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/donation/createDonation", { title, description, motive, contact, startDate: startDate.toISOString(), finishDate: finishDate.toISOString()});
            setSnackbarMessage("Campaña agregada con exito");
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
                setSnackbarMessage('Asegurese de ingresar una fecha valida');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingRegister(false);

            }
        }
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
                                    label="Titulo"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('title', {
                                        required: 'Se requiere un Titulo',
                                    })}
                                    error={!!errors.title}
                                    helperText={errors.title?.message}

                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Descripcion"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('description', {
                                        required: 'Se requiere una descripcion',

                                    })}
                                    error={!!errors.description}
                                    helperText={errors.description?.message}
                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Motivo"
                                    type='text'
                                    variant="outlined"
                                    fullWidth {...register('motive', {
                                        required: 'Se requiere un motivo'
                                    })}

                                    error={!!errors.motive}
                                    helperText={errors.motive?.message}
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
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DateField
                                        onError={() => {
                                            setSnackbarMessage('Asegurese de que la fecha de inicio no sea pasada');
                                            setSnackbarSeverity("info");
                                            setSnackbarOpen(true);
                                        }}
                                        label="Fecha Inicio"
                                        value={null}
                                        onChange={(newValue) => setDiaInicio(newValue)}
                                        format="DD-MM-YYYY"
                                    />
                                </LocalizationProvider>
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DateField
                                        disablePast
                                        onError={() => {
                                            setSnackbarMessage('Asegurese de que la fecha de fin no sea pasada');
                                            setSnackbarSeverity("info");
                                            setSnackbarOpen(true);
                                        }}
                                        label="Fecha Fin"
                                        value={null}
                                        onChange={(newValue) => setDiaFin(newValue)}
                                        format="DD-MM-YYYY"
                                    />
                                </LocalizationProvider>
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
                                    Registrar Campaña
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
export default donaciones;