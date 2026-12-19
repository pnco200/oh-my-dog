import { Alert, AlertColor, Box, Grid, MenuItem, Paper, Snackbar, TextField, Typography } from '@mui/material';
import { DataGrid, GridPagination, GridLocaleText, GridColDef } from '@mui/x-data-grid';
import { useRouter } from 'next/router';
import { Header } from '../../components/Header';
import { esESGrid } from '../../components/GridEsp'
import axios from 'axios';
import Loader from '../../components/Loader';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context';
import { Title } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateField } from '@mui/x-date-pickers';
import { LoadingButton } from '@mui/lab';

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

let deWormloginBtnStyle: object = {
    ...loginBtnStyle,
    top: '4.55rem'
};



type vacData = {
    date: Date,
    vaccineTypeId: Number;
}

type weightData = {
    date: Date,
    weight: Number;
}

type deWormData = {
    date: Date,
}

type castrationData = {
    date: Date
}
const libreta = () => {
    const router = useRouter();
    const { dogId } = router.query; // Access the dog ID from the query parameters
    const { checkRole } = useContext(AuthContext);
    const { register: registerVac, handleSubmit: handleSubmitVac, formState: { errors: errorsVac } } = useForm<vacData>();
    const { register: registerWeight, handleSubmit: handleSubmitWeight, formState: { errors: errorsWeight } } = useForm<weightData>();
    const { register: registerDeWorm, handleSubmit: handleSubmitDeWorm, formState: { errors: errorsDeWorm } } = useForm<deWormData>();
    const { register: registerCastration, handleSubmit: handleSubmitCastration, formState: { errors: errorsCastration } } = useForm<castrationData>();

    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();

    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    const [dogName, setDogName] = useState<String>("")
    const [finalId, setFinalId] = useState<Number>(null);

    const [diaVac, setDiaVac] = React.useState<any>();
    const [diaWeight, setDiaWeight] = React.useState<any>();
    const [diaDeWorm, setDiaDeWorm] = React.useState<any>();
    const [diaCastration, setDiaCastration] = React.useState<any>();

    const [loadingVac, setLoadingVac] = useState<boolean>(false);
    const [loadingWeight, setLoadingWeight] = useState<boolean>(false);
    const [loadingDeWorm, setLoadingDeWorm] = useState<boolean>(false);
    const [loadingCastration, setLoadingCastration] = useState<boolean>(false);

    const [vac, setVac] = useState<any[]>([]);
    const [deWorm, setDeWorm] = useState<any[]>([]);
    const [weight, setWeight] = useState<any[]>([]);
    const [fechaCastration, setFechaCastration] = useState<any>(null);

    const rowVaccinationHistory = vac.map(e => ({
        id: e.id,
        date: new Date(e.date).toLocaleDateString("es-AR"),
        type: e.type.id == 1 ? "Enfermedades" : "Antirrabica"
    }));
    const rowWeightHistory = weight.map(e => ({
        id: e.id,
        date: new Date(e.date).toLocaleDateString("es-AR"),
        weight: e.weight, // Use `item.weight` instead of `item.date`
    }));
    const rowDewormingHistory = deWorm.map(e => ({
        id: e.id,
        date: new Date(e.date).toLocaleDateString("es-AR")
    }));

    const columnsVaccine: GridColDef[] = [
        { field: 'date', headerName: 'FECHA', width: 230, headerAlign: 'center', align: 'center' },

        { field: 'type', headerName: 'TIPO', width: 230, headerAlign: 'center', align: 'center' },
    ];

    const columnsDeWorm: GridColDef[] = [
        { field: 'date', headerName: 'FECHA', width: 230, headerAlign: 'center', align: 'center' },
    ];

    const columnsWeight: GridColDef[] = [
        { field: 'date', headerName: 'FECHA', width: 230, headerAlign: 'center', align: 'center' },

        { field: 'weight', headerName: 'PESO', width: 230, headerAlign: 'center', align: 'center' },
    ];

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

    useEffect(() => {
        if (dogId) {
            fetchData();
        }
    }, [dogId]);

    const fetchData = async () => {
        try {
            const url = `http://localhost:3000/ing/dogs/getSanitaryRecordOfDog/${dogId}`
            const res = await axios.get(url);
            if (res.status === 200) {
                const data = res.data;
                setDogName(data.body.dog.name)
                if (data.body.dog.deworm.length > 0) {
                    setDeWorm(data.body.dog.deworm)
                } else {
                    setDeWorm([]);
                }
                if (data.body.dog.vaccine.length > 0) {
                    setVac(data.body.dog.vaccine)
                } else {
                    setVac([]);
                }
                if (data.body.dog.weight.length > 0) {
                    setWeight(data.body.dog.weight)
                } else {
                    setWeight([]);
                }
                if(data.body.dog.isNeutered === 'true'){ //LA DB DEVUELVE UN STRING NO UN BOOLEAN
                    setFechaCastration(new Date(data.body.dog.neteuredDate).toLocaleDateString("es-AR"));
                }
            } else {
            }
        } catch (err) {
            setSnackbarMessage('Error en la conexión con la base de datos');
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };


    //PASAR ID's SEPARADOS
    const submitVac = async ({ date, vaccineTypeId }: vacData) => {
        let currentDate = new Date(new Date().setHours(0, 0, 0, 0));
        setLoadingVac(true);
        if (!diaVac) {
            setSnackbarMessage('Asegurese de ingresar una fecha de vacunacion');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingVac(false);
            return;
        }
        const vacDate: Date = diaVac.toDate();
        if (vacDate > currentDate) {
            setLoadingVac(false);
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/createVaccine", { dogId: Number(dogId), date: vacDate.toISOString(), vaccineTypeId });
            setLoadingVac(false);
            setSnackbarMessage("Vacuna agregada a la libreta");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            fetchData();
        } catch (error) {
            if (error.response) {
                setLoadingVac(false);
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('Asegurese de ingresar una fecha valida');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingVac(false);

            }
        }
    }

    const submitWeight = async ({ date, weight }: weightData) => {
        let currentDate = new Date(new Date().setHours(0, 0, 0, 0));
        setLoadingWeight(true);
        if (!diaWeight) {
            setSnackbarMessage('Asegurese de ingresar una fecha de pesaje');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingWeight(false);
            return;
        }
        const weightDate: Date = diaWeight.toDate();
        if (weightDate > currentDate) {
            setLoadingWeight(false);
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/createWeight", { dogId: Number(dogId), date: weightDate.toISOString(), weight: Number(weight) });
            setLoadingWeight(false);
            setSnackbarMessage("Peso agregado a la libreta");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            fetchData();
        } catch (error) {
            if (error.response) {
                setLoadingWeight(false);
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('Asegurese de ingresar una fecha valida');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingWeight(false);
            }
        }
    }

    const submitDeWorm = async ({ date }: deWormData) => {
        let currentDate = new Date(new Date().setHours(0, 0, 0, 0));
        setLoadingDeWorm(true);
        if (!diaDeWorm) {
            setSnackbarMessage('Asegurese de ingresar una fecha de desparasitacion');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingDeWorm(false);
            return;
        }
        const DeWormDate: Date = diaDeWorm.toDate();
        if (DeWormDate > currentDate) {
            setLoadingDeWorm(false);
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/createDeWorm", { dogId: Number(dogId), date: DeWormDate.toISOString() });
            setLoadingDeWorm(false);
            setSnackbarMessage("Desparasitacion agregada a la libreta");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            fetchData();
        } catch (error) {
            if (error.response) {
                setLoadingDeWorm(false);
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('Asegurese de ingresar una fecha valida');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingDeWorm(false);

            }
        }
    }

    const submitCastration = async ({ date }: castrationData) => {
        let currentDate = new Date(new Date().setHours(0, 0, 0, 0));
        setLoadingCastration(true);
        if (!diaCastration) {
            setSnackbarMessage('Asegurese de ingresar una fecha de castracion');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingCastration(false);
            return;
        }
        const castrationDate: Date = diaCastration.toDate();
        if (castrationDate > currentDate) {
            setLoadingCastration(false);
            return;
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/updateNeutered", { dogId: Number(dogId), date: castrationDate.toISOString(), isNeutered: 'true' });
            setLoadingCastration(false);
            setSnackbarMessage("Castracion agregada a la libreta");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            fetchData();
        } catch (error) {
            if (error.response) {
                setLoadingCastration(false);
                setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            } else {
                setSnackbarMessage('Asegurese de ingresar una fecha valida');
                setSnackbarSeverity("info");
                setSnackbarOpen(true);
                setLoadingCastration(false);

            }
        }
    }
    return (
        <>
            <Loader open={loadingPage}></Loader>
            <Header rol={"admin"}></Header>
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
            <Grid>
                {fechaCastration ? <Typography variant='h6'> Castrado el {fechaCastration} </Typography>:
                    <form
                        onSubmit={handleSubmitCastration(submitCastration)}
                        noValidate
                        style={{
                            padding: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Box sx={{ height: 60, width: '100%' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateField
                                    disableFuture
                                    onError={() => {
                                        setSnackbarMessage('Asegurese de que la fecha de castracion no es mayor a la fecha actual');
                                        setSnackbarSeverity("info");
                                        setSnackbarOpen(true);
                                    }}
                                    label="Fecha"
                                    value={null}
                                    onChange={(newValue) => setDiaCastration(newValue)}
                                    format="DD-MM-YYYY"
                                />
                            </LocalizationProvider>
                        </Box>
                        <LoadingButton 
                            type="submit"
                            size='large'
                            fullWidth
                            sx={{ background: '#472c1b', '&:hover': { background: '#94ccdc', }, margin: '5px', width: "15rem" }}                        
                            loading={loadingCastration}
                            disabled={loadingDeWorm || loadingWeight || loadingVac}
                        >
                            Agregar Castracion                        
                        </LoadingButton>
                    </form>}
            </Grid>
            <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                    <Paper>
                        <Typography variant="h6">Historial De Vacunas de {dogName} </Typography>
                        <DataGrid
                            sx={{ height: "23.2rem" }}
                            rows={rowVaccinationHistory}
                            columns={columnsVaccine}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            localeText={esESGrid}
                        />
                    </Paper>
                    <form
                        onSubmit={handleSubmitVac(submitVac)}
                        noValidate
                        style={{
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}

                    >
                        <Box sx={{ minWidth: 100 }}>
                            <TextField
                                select
                                label="Tipo de Vacuna"
                                fullWidth {...registerVac('vaccineTypeId', {
                                    required: 'Debe seleccionar una vacuna',
                                })}
                                defaultValue=''
                                error={!!errorsVac.vaccineTypeId}
                                helperText={errorsVac.vaccineTypeId?.message}
                            >
                                <MenuItem key={1} value={1}>
                                    {"Enfermedades"}
                                </MenuItem>
                                <MenuItem key={2} value={2}>
                                    {"Antirrabica"}
                                </MenuItem>
                            </TextField>

                        </Box>
                        <Box sx={{ height: 50, width: '100%' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateField
                                    disableFuture
                                    onError={() => {
                                        setSnackbarMessage('Asegurese de que la fecha de vacunacion no es mayor a la fecha actual');
                                        setSnackbarSeverity("info");
                                        setSnackbarOpen(true);
                                    }}
                                    label="Fecha"
                                    value={null}
                                    onChange={(newValue) => setDiaVac(newValue)}
                                    format="DD-MM-YYYY"
                                />
                            </LocalizationProvider>
                        </Box>
                        <LoadingButton
                            type="submit"
                            color="secondary"
                            size='large'
                            fullWidth
                            sx={loginBtnStyle}
                            loading={loadingVac}
                            disabled={loadingDeWorm || loadingWeight || loadingCastration}
                        >
                            Cargar Vacuna
                        </LoadingButton>
                    </form>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Paper>
                        <Typography variant="h6">Historial de Peso de {dogName}</Typography>
                        <DataGrid
                            sx={{ height: "23.2rem" }}
                            rows={rowWeightHistory}
                            columns={columnsWeight}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            localeText={esESGrid}
                        />
                    </Paper>
                    <form
                        onSubmit={handleSubmitWeight(submitWeight)}
                        noValidate
                        style={{
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}

                    >
                        <TextField
                            label="Peso"
                            type='text'
                            variant="outlined"
                            fullWidth {...registerWeight('weight', {
                                required: 'Se requiere un peso',
                                min: { value: 0.00000000000000000000001, message: "El peso debe ser mayor a 0" }
                            })}
                            error={!!errorsWeight.weight}
                            helperText={errorsWeight.weight?.message}
                        />
                        <Box sx={{ height: 50, width: '100%' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateField
                                    disableFuture
                                    onError={() => {
                                        setSnackbarMessage('Asegurese de que la fecha del peso no es mayor a la fecha actual');
                                        setSnackbarSeverity("info");
                                        setSnackbarOpen(true);
                                    }}
                                    label="Fecha"
                                    value={null}
                                    onChange={(newValue) => setDiaWeight(newValue)}
                                    format="DD-MM-YYYY"
                                />
                            </LocalizationProvider>
                        </Box>
                        <LoadingButton
                            type="submit"
                            color="secondary"
                            size='large'
                            fullWidth
                            sx={loginBtnStyle}
                            loading={loadingWeight}
                            disabled={loadingVac || loadingDeWorm || loadingCastration}
                        >
                            Cargar Peso
                        </LoadingButton>
                    </form>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Paper>
                        <Typography variant="h6">Historial de Desparasitaciones de {dogName}</Typography>
                        <DataGrid
                            sx={{ height: "23.2rem" }}
                            rows={rowDewormingHistory}
                            columns={columnsDeWorm}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            localeText={esESGrid}
                        />
                    </Paper>
                    <form
                        onSubmit={handleSubmitDeWorm(submitDeWorm)}
                        noValidate
                        style={{
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}
                    >
                        <Box sx={{ height: 50, width: '100%' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateField
                                    disableFuture
                                    onError={() => {
                                        setSnackbarMessage('Asegurese de que la fecha de desparasitacion no es mayor a la fecha actual');
                                        setSnackbarSeverity("info");
                                        setSnackbarOpen(true);
                                    }}
                                    label="Fecha"
                                    value={null}
                                    onChange={(newValue) => setDiaDeWorm(newValue)}
                                    format="DD-MM-YYYY"
                                />
                            </LocalizationProvider>
                        </Box>
                        <LoadingButton
                            type="submit"
                            color="secondary"
                            size='large'
                            fullWidth
                            sx={deWormloginBtnStyle}
                            loading={loadingDeWorm}
                            disabled={loadingVac || loadingWeight || loadingCastration}
                        >
                            Cargar Desparasitacion
                        </LoadingButton>
                    </form>
                </Grid>
            </Grid>
        </>
    );
};

export default libreta;

