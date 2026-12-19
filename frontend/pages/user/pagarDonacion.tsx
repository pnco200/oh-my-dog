import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { Alert, AlertColor, Box, Grid, Snackbar, TextField, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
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
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { esESGrid } from '../../components/GridEsp';
import { Margin } from '@mui/icons-material';
import Cookies from 'js-cookie';

const GridItem = styled(Typography)({
    overflowWrap: 'break-word',
});

type FormData = {
    name: string,
    cardNumber: number,
    securityCode: number,
    ammount: number,
    token?: number,
    dueMonth: string,
    dueYear: string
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
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};

const pagarDonacion = () => {

    const router = useRouter();
    const { checkRole } = useContext(AuthContext);
    const [token, setToken] = useState<String>(null);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    const { donationId } = router.query; // Access the dog ID from the query parameters
    const [isVisitor, setIsVisitor] = useState<boolean>(false);
    const [donation, setDonation] = useState<any>();
    const [donations, setDonations] = useState([]);
    const [loadingDonation, setLoadingDonation] = useState<boolean>(false)

    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (res) {
                if (res.includes("Admin")) {
                    router.push("/user/admin");
                } else {
                    setIsVisitor(false);
                }
                setToken(Cookies.get("token"));
            } else {
                setIsVisitor(true);
            }
            setLoadingPage(false);
        })()
    }, [])

    const columns: GridColDef[] = [
        { field: 'amount', headerName: 'MONTO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'date', headerName: 'FECHA', width: 200, headerAlign: 'center', align: 'center' },
    ];

    const rows = donations.map(data => ({
        id: data.id,
        amount: `$${data.amount}`,
        date: new Date(data.date).toLocaleDateString("es-AR")
    }));

    useEffect(() => {
        if (donationId) {
            fetchDonation();
            fetchDonations();
        }
    }, [donationId]);

    const fetchDonation = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/ing/donation/getActiveDonationById/${donationId}`);
            const fetchedDonation = response.data.body;
            setDonation(fetchedDonation);
        } catch (error) {
        }
    };

    const onPayment = async ( {name, cardNumber, securityCode, ammount, dueMonth, dueYear} : FormData ) => {
        setLoadingDonation(true);
        try {
            const response = await axios.post("http://localhost:3000/ing/donation/makePayment", {donationId: Number(donationId), name: name, expire_month: dueMonth, expire_year: dueYear, cardNumber: cardNumber, amount: Number(ammount), securityCode: Number(securityCode), token: isVisitor? null : token});
            setSnackbarMessage(response.data.message ?? "");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
        }
        catch (error: any) {
            if (error) {
                setSnackbarMessage(error.response.data.message ?? 'A ocurrido un error inesperado.');
                setSnackbarSeverity("error");
            }
            setSnackbarOpen(true);
        }
        fetchDonations();
        setLoadingDonation(false)
    }

    const fetchDonations = async () => {
        try{
            const response = await axios.get(`http://localhost:3000/ing/donation/getPaymentsOfDonation/${donationId}`);
            if (response.data.status == 200) {
                setDonations(response.data.body);
            } else {
                setDonations([]);
            }
        }
        catch (error) {
            console.log('Error');
            return null;
        }
    }

    return (
        <>
            <Loader open={loadingPage}></Loader>
            <Header rol='user' />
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
                        onClose={() => setSnackbarOpen(false)}
                    >
                        <Alert severity={snackbarSeverity} variant="filled">{snackbarMessage}</Alert>
                    </Snackbar>
                </div>
            }
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <Typography sx={{ margin: '0.35rem', textAlign: 'center' }} variant='h5'>Informacion de la campaña</Typography>
                    {donation && (
                        <>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Titulo:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{donation.title}</GridItem>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Descripcion:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{donation.description}</GridItem>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Contacto:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{donation.contact}</GridItem>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Motivo:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{donation.motive}</GridItem>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Fecha de Inicio:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{new Date(donation.startDate).toLocaleDateString("es-AR")}</GridItem>
                            <Typography sx={{ margin: '0.35rem' }} variant='h5'>Fecha de Fin:</Typography>
                            <GridItem sx={{ margin: '0.35rem' }} variant='h6'>{new Date(donation.finishDate).toLocaleDateString("es-AR")}</GridItem>
                        </>
                    )}
                </Grid>
                <Grid item xs={4}>
                    <Typography sx={{ margin: '0.35rem', textAlign: 'center' }} variant='h5'>Donaciones Realizadas</Typography>
                    <Grid sx={{ height: "40rem", width: '100%'}}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 10,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            disableRowSelectionOnClick
                            localeText={esESGrid}
                        />
                    </Grid>
                </Grid>
                <Grid item xs={4}>
                    <Typography sx={{ margin: '0.35rem', textAlign: 'center' }} variant='h5'>Contribuir</Typography>
                    <form onSubmit={handleSubmit(onPayment)} noValidate style={formStyle}>
                        <Grid container>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Numero de la tarjeta de credito"
                                    type='number'
                                    variant="outlined"
                                    fullWidth {...register('cardNumber', {
                                        required: 'Se requiere un numero de tarjeta',
                                        minLength: { value: 12, message: 'Debe tener minimo 12 caracteres' },
                                        maxLength: { value: 19, message: 'Debe tener maximo 19 caracteres' },
                                        min: { value: 0, message: 'No puede ser negativo' }
                                    })}
                                    error={!!errors.cardNumber}
                                    helperText={errors.cardNumber?.message}
                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Nombre que figura en la tarjeta"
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
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <TextField
                                            label="Mes (MM)"
                                            variant="outlined"
                                            fullWidth
                                            {...register('dueMonth', {
                                                required: 'Se requiere el mes',
                                                pattern: {
                                                    value: /^(0[1-9]|1[0-2])$/,
                                                    message: 'Formato de mes inválido (MM)',
                                                },
                                            })}
                                            error={!!errors.dueMonth}
                                            helperText={errors.dueMonth?.message}
                                        />
                                    </Grid>
                                    <Grid item xs={6}>
                                        <TextField
                                            label="Año (AA)"
                                            variant="outlined"
                                            fullWidth
                                            {...register('dueYear', {
                                                required: 'Se requiere el año',
                                                pattern: {
                                                    value: /^(2[2-9]|2[3-9]|3[0-1]|4[0-9]|5[0-9])$/,
                                                    message: 'Formato de año inválido (AA)',
                                                },
                                            })}
                                            error={!!errors.dueYear}
                                            helperText={errors.dueYear?.message}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Codigo de seguridad"
                                    type="number"
                                    variant="outlined"
                                    fullWidth
                                    {...register('securityCode', {
                                        required: 'Se requiere un codigo de seguridad',
                                        minLength: { value: 3, message: 'Debe tener al menos 3 caracteres' },
                                        maxLength: { value: 4, message: 'Debe tener como máximo 4 caracteres' },
                                        min: { value: 0, message: 'No puede ser negativo' },
                                    })}
                                    error={!!errors.securityCode}
                                    helperText={errors.securityCode?.message}
                                />
                            </Grid>
                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <TextField
                                    label="Monto a donar"
                                    type='number'
                                    variant="outlined"
                                    fullWidth {...register('ammount', {
                                        required: 'Se requiere un monto',
                                        min: { value: 1, message: 'No puede donar menos de 1$' }
                                    })}
                                    error={!!errors.ammount}
                                    helperText={errors.ammount?.message}
                                />
                            </Grid>

                            <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                <LoadingButton
                                    type="submit"
                                    color="secondary"
                                    size='large'
                                    fullWidth
                                    sx={registerBtnStyle}
                                    loading={loadingDonation} //Cambiar
                                >
                                    Pagar Donacion
                                </LoadingButton>
                            </Grid>
                        </Grid>
                    </form>
                </Grid>
            </Grid>
        </>
    );
}

export default pagarDonacion;