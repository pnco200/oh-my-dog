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



const guarderias = () => {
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
    const [paseadores, setPaseadores] = useState([]);

    const columns: GridColDef[] = [
        { field: 'name', headerName: 'NOMBRE DEL PASEADOR', flex:1, headerAlign: 'center', align: 'center' },

        { field: 'location', headerName: 'ZONA DE TRABAJO', flex:1,  headerAlign: 'center', align: 'center' },

        { field: 'contact', headerName: 'CONTACTO', flex: 1, headerAlign: 'center', align: 'center' },

    ];
    const rows = paseadores.map(data => ({
        id: data.id,
        name: data.name,
        location: data.location,
        contact: data.contact,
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
            fetchPaseadores();
            setLoadingPage(false);
        })()
    }, [])

    const fetchPaseadores = async () => {
        try {
            const response = await axios.get("http://localhost:3000/ing/dogs/getAllWalkers"); //Rellenar esto y las rows arriba
            if (response.data.status == 200) {
                setPaseadores(response.data.body);
            } else {
                setPaseadores([]);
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
                <Typography variant="h5">Listado de Paseadores</Typography>
                <Box sx={{ height: "40rem", width: '100%' }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 12,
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
export default guarderias;