import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { Alert, AlertColor, Box, Card, Grid, MenuItem, Select, Snackbar, TextField, Typography } from '@mui/material';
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
import { Male } from '@mui/icons-material';
import Cookies from 'js-cookie';

type FormData = {
    dog: string,
    gender: string,
    contact: string,
};

let mainDivStyles: object = {
    position: "absolute",
    top: "-5%",
    padding: 0,
    margin: 0,
    paddingBottom: '5rem'
};
let logModalStylesRight: object = {
    width: '70rem',
    height: '42rem',
    background: 'white',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '6rem',
    marginBottom: '2rem',
    position: "absolute",
    left: "40%",
    top: "10%"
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

const cruza = () => {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const { checkRole } = useContext(AuthContext);
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);
    const [diaFin, setDiaFin] = useState<any>();
    const [isVisitor, setIsVisitor] = useState<boolean>(false);
    const [loadingRegister, setLoadingRegister] = useState<boolean>(false);
    const [recommendedDogs, setRecommendedDogs] = useState([]);
    const [availableDogs, setavailableDogs] = useState([]);
    const { cruzaId } = router.query; // Access the dog ID from the query parameters
    const [dogName, setDogName] = useState<String>();

    const columnsRecommended: GridColDef[] = [
        { field: 'dog', headerName: 'PERRO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'gender', headerName: 'SEXO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'race', headerName: 'RAZA', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'ownerName', headerName: 'DUEÑO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'contact', headerName: 'CONTACTO', flex: 1, headerAlign: 'center', align: 'center' },
    ];

    const columnsAvailable: GridColDef[] = [
        { field: 'dog', headerName: 'PERRO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'gender', headerName: 'SEXO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'race', headerName: 'RAZA', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'ownerName', headerName: 'DUEÑO', flex: 1, headerAlign: 'center', align: 'center' },
        { field: 'contact', headerName: 'CONTACTO', flex: 1, headerAlign: 'center', align: 'center' },
    ];


    const rowsRecommended = recommendedDogs.map(e => ({
        id: e.id,
        dog: e.dog.name,
        race: e.dog.race,
        gender: e.isMale ? 'Macho' : 'Hembra',
        ownerName: e.dog.owner.name,
        contact: e.contact,
    }));

    const rowsAvailable = availableDogs.map(e => ({
        id: e.id,
        dog: e.dog.name,
        race: e.dog.race,
        gender: e.isMale ? 'Macho' : 'Hembra',
        ownerName: e.dog.owner.name,
        contact: e.contact,
    }));

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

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
            setLoadingPage(false);
        })();
    }, []);

    useEffect(() => {
        if (cruzaId) {
            fetchCruzasRecomendadas();
        }
    }, [cruzaId]);

    const fetchCruzasRecomendadas = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/ing/dogs/getMatchesOfCruza/${cruzaId}`);
            setRecommendedDogs(response.data.body.race)
            setavailableDogs(response.data.body.gender)
            setDogName(response.data.body.cruza.dog.name);

            if (response.data.body.race.length == 0 && response.data.body.gender.length == 0) {
                setSnackbarMessage('No hay cruzas disponibles');
                setSnackbarSeverity("warning");
                setSnackbarOpen(true);
            }
        }
        catch (error) {
            setSnackbarMessage('No hay cruzas disponibles');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            return null
        }
    };

    return (
        <>
            <Loader open={loadingPage}></Loader>

            <Header rol='user' />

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
            <Box>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                    <Typography variant='h6' justifyContent={'center'}>Cruzas disponibles para {dogName}</Typography>
                        <Card>
                            <Box sx={{ height: 631, width: '100%' }}>
                                <DataGrid
                                    rows={rowsAvailable}
                                    columns={columnsAvailable}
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
                    <Grid item xs={6}>
                        <Typography variant='h6' justifyContent={'center'}>Cruzas recomendadas para {dogName}</Typography>
                        <Card>
                            <Box sx={{ height: 631, width: '100%' }}>
                                <DataGrid
                                    rows={rowsRecommended}
                                    columns={columnsRecommended}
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
                </Grid>
            </Box>

        </>
    );
};

export default cruza