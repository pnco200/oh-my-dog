import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Grid, TextField, Typography, Snackbar, Alert, AlertColor, useMediaQuery } from '@mui/material';
import { useForm } from "react-hook-form";
import { validations } from '../../utils/index';
import { AuthContext } from '../../context';
import Cookies from 'js-cookie';
import { LoadingButton } from '@mui/lab';
import logo1 from '../../public/Logo1-removebg-preview.png';
import Image from 'next/image';
import Loader from '../../components/Loader';

type FormData = {
    email: string,
    password: string,
};

let mainDivStyles: object = {
    padding: 0,
    margin: 0,
    minHeight: '100vh', 
    paddingBottom: '2rem'
};

let logModalStyles: object = {
    width: '20rem',
    height: '33rem',
    background: 'white',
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
    width: '100%',
    height: '2.813rem',
    color: 'white',
    borderRadius: '0.375rem',
    marginTop: '1rem',
    outline: 'none',
    border: 'none',
    background: '#472c1b',
    '&:hover': {
      background: '#94ccdc',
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

export default function LoginPage() {
    const router = useRouter();
    const {checkRole} = useContext(AuthContext);
    const { loginUser } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingLogin, setLoadingLogin] = useState<boolean>(false);
    const [redirectTo, setRedirectTo] = useState<string | null>(null)
    const isMobile = useMediaQuery('(max-width: 845px)');
    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    useEffect(() => {
        if (!router.isReady) return;
        if (router.query?.redirectTo) {
            const redirectTo: string = router.query.redirectTo as string
            setRedirectTo(redirectTo)
        }
    }, [router.isReady])

    const onLoginUser = async ({ email, password }: FormData) => {
        setLoadingLogin(true);
        const isValidLogin = await loginUser(email, password);

        if (!isValidLogin) {
            setLoadingLogin(false);
            setSnackbarOpen(true);
            setSnackbarMessage('Mail o Contraseña invalidos');
            setSnackbarSeverity("error");
            return;
        }
        let token: any = Cookies.get('token');
        setLoadingLogin(false);
        if (redirectTo){
            router.push(redirectTo)
        }
        else{
            router.push('/')
        }
    }
    //SI TIENE ROL LO MANDO A DONDE CORRESPONDA.
    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if(!res){
                setLoadingPage(false);
            } else if(res.includes("Admin")){
                router.push("/admin/menu");
            } else if(res.includes("User") && !res.includes("Admin")){
                router.push("/user/menu");
            }
        
        })()
    }, [])
    return (
        <>
        <Loader open={loadingPage}></Loader>

        {snackbarOpen &&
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
                <Grid item xs={10} sm={10} md={8} lg={6} xl={4} sx={logModalStyles}>
                    <Grid container>
                        <Grid item xs={12} sx={{position: 'relative', left: '34%', top: '20%'}}>
                        <Image src={logo1} alt="Image" width={172.5} height={141} />

                        </Grid>
                    </Grid>
                    <form
                        onSubmit={handleSubmit(onLoginUser)}
                        noValidate
                        style={{ 
                            padding: '1.5rem', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '1rem',
                        }}
                    >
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
                    
                        <TextField
                            label="Contraseña"
                            type='password'
                            variant="outlined"
                            fullWidth {...register('password', {
                                required: 'Se requiere una contraseña',
                                minLength: { value: 6, message: 'Minimo 6 caracteres' }
                            })}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                        />
                        <LoadingButton
                            type="submit"
                            color="secondary"
                            size='large'
                            fullWidth
                            sx={loginBtnStyle}
                            loading={loadingLogin}
                        >
                            Acceder
                        </LoadingButton>
                        <LoadingButton
                            sx={loginBtnStyle}
                            onClick={() => {
                                router.push("/user/menu")
                            }}
                        >
                            Acceder Como Invitado
                        </LoadingButton>
                    </form>
                </Grid>
                <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
            </Grid>
        </>
    )
};