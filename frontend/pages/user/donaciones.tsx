import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { Alert, AlertColor, Box, Grid, Snackbar, TextField, Typography } from '@mui/material';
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
    const [isVisitor, setIsVisitor] = useState<boolean>(false);
    const [donationId, setDonationId] = useState<number>();
    const [donations, setDonations] = useState([]);

    const columns: GridColDef[] = [
        { field: 'title', headerName: 'TITULO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'description', headerName: 'DESCRIPCION', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'motive', headerName: 'MOTIVO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'contact', headerName: 'CONTACTO', width: 150, headerAlign: 'center', align: 'center' },

        { field: 'startDate', headerName: 'INICIO', width: 100, headerAlign: 'center', align: 'center' },

        { field: 'finishDate', headerName: 'FIN', width: 100, headerAlign: 'center', align: 'center' },

        {
            field: 'seeMore', headerName: 'VER MAS', width: 100, headerAlign: 'center', align: 'center', renderCell: (param) => {
                return (
                    <LoadingButton sx={{
                        backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', ':hover': {
                            bgcolor: '#94ccdc',
                            color: 'white',
                        },
                    }} onClick={() => {
                        router.push({
                            pathname: 'http://localhost:3001/user/pagarDonacion/',
                            query: { donationId: param.row.id },
                        });
                    }}>
                        Ver Mas
                    </LoadingButton>
                );
            }
        },

    ];
    const rows = donations.map(data => ({
        id: data.id,
        title: data.title,
        description: data.description,
        contact: data.contact,
        motive: data.motive,
        startDate: new Date(data.startDate).toLocaleDateString("es-AR"),
        finishDate: new Date(data.finishDate).toLocaleDateString("es-AR")
    }));

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (res) {
                if (res.includes("Admin")) {
                    router.push("/user/admin");
                } else {
                    setIsVisitor(false);
                }
            } else {
                setIsVisitor(true);
            }
            fetchDonations();
            setLoadingPage(false);
        })()
    }, [])

    const fetchDonations = async () => {
        try {
            const response = await axios.get("http://localhost:3000/ing/donation/getAllDonations");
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
                        onClose={() => setSnackbarOpen(false)}>
                        <Alert severity={snackbarSeverity} variant="filled">{snackbarMessage}</Alert>
                    </Snackbar>
                </div>
            }
            <Grid sx={{ width: '100%', borderRadius: "2%", borderColor: "black" }}>
                <Typography variant="h5">Campañas de donacion activas</Typography>
                <Box sx={{ height: "36rem", width: '100%' }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 9,
                                },
                            },
                        }}
                        pageSizeOptions={[5]}
                        disableRowSelectionOnClick
                        localeText={esESGrid}
                    />
                </Box>
            </Grid>
        </>
    )
};
export default donaciones;