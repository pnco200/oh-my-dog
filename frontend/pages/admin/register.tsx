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

type FormData = {
    name: string,
    lastName: string,
    email: string,
    password: string,
    dni: number,
    userPhone: number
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
    maxHeight: '45rem',
    height: 'auto',
    background: 'white',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '6rem',
    fontFamily: 'Archivo',
};

let titleStyles: object = {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: '2.375rem',
    fontStyle: 'bolder',
    lineHeight: '101%',
    fontFamily: "Archivo",
    marginBottom: '0.5rem',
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

let loginCont: object = {
    fontFamily: 'Archivo',
    display: 'inline-flex',
    flexDirection: 'row',
    marginTop: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
    gap: '0.5rem',
};

let formStyle: object = {
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};


const RegisterPage = () => {
    const router = useRouter();
    const {checkRole} = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingRegisterUser, setLoadingRegisterUser] = useState<boolean>(false);
    const { registerUser } = useContext(AuthContext);
    const [showSignedUpModal, setShowSignedUpModal] = useState<boolean>(false);
    const [redirectTo, setRedirectTo] = useState<string | null>(null)
    const [userEmail, setUserEmail] = useState<string>('');
    const [userPhone, setUserPhone] = useState<string>('');
    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };
   
    const onRegisterUser = async ({ name, lastName,  email, dni, userPhone }: FormData) => {
        setLoadingRegisterUser(true);
        try {
            setUserEmail(email);
            let parsedDni = Number(dni)
            const response = await axios.post("http://localhost:3000/ing/auth/register", { name, lastName, email, dni:parsedDni, userPhone});
            setLoadingRegisterUser(false);
            setSnackbarMessage(response.data.message ?? "");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            await delay(2000);
            router.push("/admin/menu")
        }
        catch (error: any) {
            if (error) {
                setSnackbarMessage(error.response.data.message ?? 'A ocurrido un error inesperado.');
                setSnackbarSeverity("error");
            }
            setLoadingRegisterUser(false);
            setSnackbarOpen(true);
        }
    };
    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if(!res || !res.includes("Admin")){
                router.push("/auth/login");
            }else{
                setLoadingPage(false);
            }
        })()
    }, [])

    useEffect(() => {
        if (!router.isReady) return;
        if (router.query?.redirectTo) {
            const redirectTo: string = router.query.redirectTo as string
            setRedirectTo(redirectTo)
        }
    }, [router.isReady])
    return (
        <>
            <Loader open={loadingPage}></Loader>

            <Header rol='admin'/>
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
            {showSignedUpModal ?
                <>
                </>
                :
                <>
                    <Grid container sx={mainDivStyles}>
                        <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
                        <Grid item xs={10} sm={10} md={8} lg={6} xl={4} sx={signModalStyles}>
                            <form onSubmit={handleSubmit(onRegisterUser)} noValidate style={formStyle}>
                                <Grid container>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} sx={{ position: 'relative', left: '40%', top: '20%' }}>
                                        <Image src={logo1} alt="Image" width={120.75} height={98.7} />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <TextField
                                            label="Nombre"
                                            type='text'
                                            variant="outlined"
                                            fullWidth {...register('name', {
                                                required: 'Se requiere un nombre',
                                            })}
                                            error={!!errors.name}
                                            helperText={errors.name?.message}
                                            
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <TextField
                                            label="Apellido"
                                            type='text'
                                            variant="outlined"
                                            fullWidth {...register('lastName', {
                                                required: 'Se requiere un apellido',
                                                
                                            })}
                                            error={!!errors.lastName}
                                            helperText={errors.lastName?.message}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <TextField
                                            label="DNI"
                                            type='number'
                                            variant="outlined"
                                            fullWidth {...register('dni', {
                                                required: 'Se requiere un DNI',
                                                maxLength: { value: 8, message: 'Debe tener 8 caracteres' }, //pueden ser menos digitos
                                                minLength: { value: 8, message: 'Debe tener 8 caracteres' },
                                                min: {value: 0, message: 'No puede ser negativo'}
                                            })}
                                            
                                            error={!!errors.dni}
                                            helperText={errors.dni?.message}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <TextField
                                            label="Email"
                                            type='email'
                                            variant="outlined"
                                            fullWidth {...register('email', {
                                                required: 'Se requiere un mail',
                                                validate: validations.isEmail
                                            })}
                                            error={!!errors.email}
                                            helperText={errors.email?.message}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <TextField
                                            label="Telefono"
                                            type='number'
                                            variant="outlined"
                                            fullWidth {...register('userPhone', {
                                                required: 'Se requiere un telefono',
                                            })}
                                            error={!!errors.userPhone}
                                            helperText={errors.userPhone?.message}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                        <LoadingButton
                                            type="submit"
                                            color="secondary"
                                            size='large'
                                            fullWidth
                                            sx={registerBtnStyle}
                                            loading={loadingRegisterUser}
                                        >
                                            Registrar
                                        </LoadingButton>
                                    </Grid>
                                </Grid>
                            </form>
                        </Grid>
                        <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
                    </Grid>
                </>
            }
        </>
    )
};
export default RegisterPage;