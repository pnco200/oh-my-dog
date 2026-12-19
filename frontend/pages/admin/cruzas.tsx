import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { Alert, AlertColor, Box, Card, Grid, Snackbar, TextField, Typography } from '@mui/material';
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



const cruzas = () => {
    const router = useRouter();
    const { checkRole } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    const [loadingRegister, setLoadingRegister] = useState<boolean>(false);
    const [cruzas, setCruzas] = useState([]);
    let rows = [];
    const columns: GridColDef[] = [
        { field: 'dog', headerName: 'PERRO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'gender', headerName: 'SEXO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'contact', headerName: 'CONTACTO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'ownerName', headerName: 'DUEÑO', flex: 1, headerAlign: 'center', align: 'center' },

    ]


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
            fetchCruzas();
            setLoadingPage(false);
        })()
    }, [])

    const fetchCruzas = async () => {

        try {
            const response = await axios.get("http://localhost:3000/ing/dogs/getAllCruzas");
            setCruzas(response.data.body);
            if(cruzas.length == 0){
                setSnackbarMessage('No hay cruzas publicadas');
                setSnackbarSeverity("warning");
                setSnackbarOpen(true);
            } else {
                rows = cruzas.map(e => ({
                    id: e.id,
                    dog: e.dog.name,
                    gender: e.isMale ? 'Macho' : 'Hembra',
                    ownerName: e.dog.owner.name,
                    contact: e.contact,
                }));
            }
        } catch (error) {
            if (error.response) {
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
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
            <Grid>
                <Typography variant='h5' justifyContent={"center"}>Perros en Cruza</Typography>

                <Card>
                    <Box sx={{ height: 631, width: '100%' }}>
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
                            localeText={esESGrid}
                        />
                    </Box>
                </Card>
            </Grid>
        </>
    )
};
export default cruzas;