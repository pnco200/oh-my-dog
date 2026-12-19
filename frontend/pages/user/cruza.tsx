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
    const [myDogsToPublish, setMyDogsToPublish] = useState([]);
    const [myDogsPublished, setMyDogsPublished] = useState([]);
    
    const columns: GridColDef[] = [
        { field: 'dog', headerName: 'PERRO', flex:1, headerAlign: 'center',  align:'center'},
        { field: 'gender', headerName: 'SEXO', flex:1, headerAlign: 'center', align:'center'},
        { field: 'contact', headerName: 'CONTACTO', flex:1, headerAlign: 'center', align:'center'},
        {
            field: 'delete', headerName: 'ELIMINAR', flex:1, headerAlign: 'center', align: 'center', renderCell: (param) => {
                return (
                    <LoadingButton sx={{
                        backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', ':hover': {
                            bgcolor: '#94ccdc',
                            color: 'white',
                        },
                    }} onClick={() => {
                        eliminarCruza(param.row.id)
                    }}>
                        ELIMINAR
                    </LoadingButton>
                );
            }
        },
        {
            field: 'seeCruzas', headerName: 'VER CRUZAS', flex:1, headerAlign: 'center', align: 'center', renderCell: (param) => {
                return (
                    <LoadingButton sx={{
                        backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', ':hover': {
                            bgcolor: '#94ccdc',
                            color: 'white',
                        },
                    }} onClick={() => {
                        handleCellClick(param.row.id)
                    }}>
                        VER CRUZAS
                    </LoadingButton>
                );
            }
        },
    ];


    const rows = myDogsPublished.map(e => ({
        id: e.id,
        dog: e.dog.name,
        contact: e.contact,
        gender: e.isMale ? 'Macho' : 'Hembra',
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
            fetchMisPerrosDisponibles()
            fetchMisCruzas();
            setLoadingPage(false);
        })();
    }, []);

    const fetchMisPerrosDisponibles = async () => {
        try {
            const token: any = Cookies.get("token");
            const response = await axios.get(`http://localhost:3000/ing/dogs/getDogsForCruzaOfUser/${token}`);
            if (response.data.body.length > 0) {
                setMyDogsToPublish(response.data.body);
            } else {
                setMyDogsToPublish(response.data.body);
                setSnackbarMessage('No hay perros disponibles para publicar');
                setSnackbarSeverity("warning");
                setSnackbarOpen(true);
            }
        }
        catch (error) {
            setSnackbarMessage('No hay perros disponibles para publicar');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            console.log('Error');
            return null
        }
    };

    const fetchMisCruzas = async () => {
        try {
            const token: any = Cookies.get("token");
            const response = await axios.get(`http://localhost:3000/ing/dogs/getUserCruzas/${token}`);
            if (response.data.body.length > 0) {
                setMyDogsPublished(response.data.body);
            } else {
                setMyDogsPublished(response.data.body);
                setSnackbarMessage('No cruzas cargadas');
                setSnackbarSeverity("warning");
                setSnackbarOpen(true);
            }
        }
        catch (error) {
            setSnackbarMessage('No hay cruzas cargadas');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            console.log('Error');
            return null
        }
    };
    
    const eliminarCruza = async (cruzaId) => {
        try {
            const token: any = Cookies.get("token");
            const response = await axios.post(`http://localhost:3000/ing/dogs/deleteCruza`, {cruzaId: cruzaId});
                setSnackbarMessage('Cruza eliminada exitosamente');
                setSnackbarSeverity("success");
                setSnackbarOpen(true);
                await delay(1500);
                router.reload();
        }
        catch (error) {
            return null
        }
    };
    const handleCellClick = (p) => {
        const cruzaId = p; // Assuming there's an 'id' field in your dog row data
        router.push({
          pathname: 'http://localhost:3001/user/cruzasDisponibles/',
          query: { cruzaId: cruzaId},
        });
    };
    const onRegister = async ({ dog, gender, contact }: FormData) => {
        setLoadingRegister(true);
        try {
            const response = await axios.post("http://localhost:3000/ing/dogs/createCruza", {dogId: Number(dog), isMale: Number(gender) == 1 ? true : false, contact});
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
        await delay(1500);
        router.reload();
        setLoadingRegister(false)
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
            <Grid container >
                <Grid item sx={mainDivStyles} xs={12} sm={4} md={4} lg={4} xl={4}>
                    <Box
                        height="100vh"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                    >
                        <form onSubmit={handleSubmit(onRegister)} noValidate style={formStyle}>
                            <Grid container>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} sx={{ position: 'relative', left: '32%', top: '10%' }}>
                                    <Image src={logo1} alt="Image" width={120.75} height={98.7} />
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                    <TextField
                                        select
                                        fullWidth {...register('dog', {
                                            required: 'Debe seleccionar un perro',
                                        })}
                                        label="Perro a Publicar"
                                        defaultValue=''
                                        error={!!errors.dog}
                                        helperText={errors.dog?.message}
                                    >

                                        {myDogsToPublish.map((option) => (
                                            <MenuItem key={option.id} value={option.id}>
                                                {option.name}
                                            </MenuItem>
                                        ))}

                                    </TextField>
                                </Grid>
                                <Grid item xs={12} sm={12} md={12} lg={12} xl={12} mt={2}>
                                    <TextField
                                        select
                                        fullWidth {...register('gender', {
                                            required: 'Debe seleccionar un sexo',
                                        })}
                                        label="Sexo"
                                        defaultValue=''
                                        error={!!errors.gender}
                                        helperText={errors.gender?.message}
                                    >
                                        <MenuItem key={0} value={0}>
                                            Hembra
                                        </MenuItem>
                                        <MenuItem key={1} value={1}>
                                            Macho
                                        </MenuItem>
                                    </TextField>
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
                                        Cargar Cruza
                                    </LoadingButton>
                                </Grid>
                            </Grid>
                        </form>
                    </Box>
                </Grid>
                <Grid item sx={logModalStylesRight}>
                <Typography justifyContent={"center"}>Perros en Cruza</Typography>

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
            </Grid>
        </>
    );
};

export default cruza