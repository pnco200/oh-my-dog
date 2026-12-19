import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Grid, TextField, Typography, Snackbar, Alert, AlertColor, useMediaQuery, Button, Container, FormControl, Box, Select, MenuItem, Card, Input, Avatar } from '@mui/material';
import { useForm } from "react-hook-form";
import { validations } from '../../utils/index';
import { AuthContext } from '../../context';
import Cookies from 'js-cookie';
import jwt_decode from "jwt-decode";
import { LoadingButton } from '@mui/lab';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import logo1 from '../../public/Logo1-removebg-preview.png';
import Image from 'next/image';
import Loader from '../../components/Loader';
import { Header } from '../../components/Header';
import DateTimePicker from 'react-datetime-picker'
import 'react-datetime-picker/dist/DateTimePicker.css'
import 'react-calendar/dist/Calendar.css'
import 'react-clock/dist/Clock.css'
import React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { DateField } from '@mui/x-date-pickers/DateField';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import axios from 'axios';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';
import { esESGrid } from '../../components/GridEsp';

type FormData = {
    name: string,
    race: string,
    color: string,
    birthDate: Date,
    image: any,
    detail: string,
    medicalHistory: string,
    userId: string
};

let mainDivStyles: object = {
    padding: 0,
    margin: 0,
    minHeight: '100vh',
    paddingBottom: '2rem'
};

let logModalStylesLeft: object = {
    width: '20rem',
    height: '50rem',
    background: 'white',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '2rem',
    marginBottom: '2rem',
    position: "relative",
    right: "30%"
};
let logModalStylesRight: object = {
    width: '58rem',
    height: '42rem',
    background: 'white',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '6rem',
    marginBottom: '2rem',
    position: "absolute",
    left: "48%",
    top: "4.2rem"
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

export default function LoginPage() {
    const router = useRouter();
    const { checkRole } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>();
    const [loadingLogin, setLoadingLogin] = useState<boolean>(false);
    const [redirectTo, setRedirectTo] = useState<string | null>(null)
    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    const [selectedImage, setSelectedImage] = useState<File>(null);
    const [isImageValid, setIsImageValid] = useState<boolean>(true)

    const [dia, setDia] = React.useState<any>();

    const [users, setUsers] = React.useState([]);

    const [perros, setPerros] = React.useState([]);

    const rows = perros.map(e => ({
        id: e.id,
        dog: e.name,
        owner: e.owner.name + " " + e.owner.lastName,
        email: e.owner.email,
        image : e.image
    }));

    useEffect(() => {
        if (!router.isReady) return;
        if (router.query?.redirectTo) {
            const redirectTo: string = router.query.redirectTo as string
            setRedirectTo(redirectTo)
        }
    }, [router.isReady])


    const columns: GridColDef[] = [
        { field: 'dog', headerName: 'PERRO', width: 230, headerAlign: 'center',  align:'center'},

        { field: 'owner', headerName: 'DUEÑO', width: 230, headerAlign: 'center', align:'center'},

        { field: 'email', headerName: 'EMAIL', width: 230, headerAlign: 'center', align:'center'},
        {
            field: "image",
            headerName: "FOTO",
            headerAlign: 'center',
            align:'center',
            width: 200,
            renderCell: (params) => {
                const base64Image = params.value ? Buffer.from(params.value).toString('base64') : null;
                const src = `data:image/png;base64,${base64Image}`;
              return (
                  <Avatar src={src} />
              );
            }
          },

    ];
    //SI TIENE ROL LO MANDO A DONDE CORRESPONDA.
    useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (!res) {
                setLoadingPage(false);
            } else if (res.includes("User") && !res.includes("Admin")) {
                router.push("/user/menu");
            }
            fetchUsuarios()
            fetchPerros()
            setLoadingPage(false);
        })()
    }, [])

    const checkImage = (image: File) => {
        if (image != null) {
            if ((image.type.toLocaleLowerCase() == "image/png") || (image.type.toLocaleLowerCase() == "image/jpeg")) {
                setIsImageValid(true);
            } else {
                setSnackbarMessage('Formato de imagen valido, solo JPEG o PNG');
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            }
        } else {
            setIsImageValid(true);
        }
    }

    const handleCellClick = (p) => {
        const dogId = p.row.id; // Assuming there's an 'id' field in your dog row data
        router.push({
          pathname: 'http://localhost:3001/admin/libreta/',
          query: { dogId: dogId },
        });
    };

    const fetchUsuarios = async () => {
        try {
            const response = await axios.get("http://localhost:3000/ing/auth/getAllUsers");
            if(response.data.body.length > 0){
                setUsers(response.data.body);
            }else{
                setUsers(response.data.body);
                setSnackbarMessage('No hay usuarios cargados');
                setSnackbarSeverity("warning");
                setSnackbarOpen(true);
            }
        }
        catch (error) {
            setSnackbarMessage('No hay usuarios cargados');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            console.log('Error');
            return null
        }
    };

    const onRegisterDog = async ({color, detail, medicalHistory, name, race,userId}: FormData) => {
        let currentDate = new Date(new Date().setHours(0,0,0,0));
        setLoadingLogin(true);
        if(!dia){
            setSnackbarMessage('Asegurese de ingresar una fecha de nacimiento');
            setSnackbarSeverity("warning");
            setSnackbarOpen(true);
            setLoadingLogin(false);
            return;
        }
        const birthDate : Date = dia.toDate();
        if(birthDate > currentDate){
            setLoadingLogin(false);
            return;
        }
        const formData = new FormData();
        formData.append('name', name);
        formData.append('detail', detail);
        formData.append('medicalHistory', medicalHistory);
        formData.append('color', color);
        formData.append('race', race);
        formData.append('birthDate', birthDate.toISOString());
        formData.append('clientId', userId);
        formData.append('image', selectedImage ? selectedImage : undefined); // Append the image file
        try{
            const response = await axios.post("http://localhost:3000/ing/dogs/createDog",formData);
            if(response.status == 200){
                setSnackbarMessage('Perro cargado exitosamente');
                setSnackbarSeverity("success");
                setSnackbarOpen(true);
                setLoadingLogin(false);
                fetchPerros()
            }
        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
            setLoadingLogin(false);
        }
    }

    const fetchPerros = async () => {
        try {
            const res = await axios.get("http://localhost:3000/ing/dogs/getAllDogs");
            if (res.status === 200) {
                setPerros(res.data.body)
            } else {
                setPerros([])
            }
        } catch (err) {
            setSnackbarMessage('Error en la conexión con la base de datos');
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };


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

            <Grid container sx={mainDivStyles}>
                <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
                <Grid item xs={10} sm={10} md={8} lg={6} xl={4} sx={logModalStylesLeft}>
                    <Typography justifyContent={"center"}>Cargar Perro</Typography>
                    <form
                        onSubmit={handleSubmit(onRegisterDog)}
                        noValidate
                        style={{
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}
                    >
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

                        <TextField
                            label="Detalle"
                            type='String'
                            variant="outlined"
                            fullWidth {...register('detail', {
                                required: 'Se requiere un detalle',

                            })}
                            error={!!errors.detail}
                            helperText={errors.detail?.message}
                        />
                        <TextField
                            label="Color"
                            type='String'
                            variant="outlined"
                            fullWidth {...register('color', {
                                required: 'Se requiere un color',
                            })}
                            error={!!errors.color}
                            helperText={errors.color?.message}
                        />
                        <TextField
                            label="Raza"
                            type='String'
                            variant="outlined"
                            fullWidth {...register('race', {
                                required: 'Se requiere una raza',
                            })}
                            error={!!errors.race}
                            helperText={errors.race?.message}
                        />
                        <TextField
                            label="Historial"
                            type='String'
                            variant="outlined"
                            fullWidth {...register('medicalHistory', {
                                required: 'Se requiere un Historial Medico',
                            })}
                            error={!!errors.medicalHistory}
                            helperText={errors.medicalHistory?.message}
                        />
                        <Box sx={{ height: 50, width: '100%' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateField                        
                                disableFuture
                                onError={() =>{
                                  setSnackbarMessage('Asegurese de que la fecha de nacimiento no es mayor a la fecha actual');
                                  setSnackbarSeverity("info");
                                  setSnackbarOpen(true);
                                }}
                                label="Fecha de Nacimiento"
                                value={null}
                                onChange={(newValue) => setDia(newValue)}
                                format="DD-MM-YYYY"
                                />
                            </LocalizationProvider>
                        </Box>
                        <Box sx={{ minWidth: 100}}>
                        <TextField
                              select
                              fullWidth {...register('userId', {
                                required: 'Debe seleccionar un cliente',
                                })}
                              label="Dueño del Perro"
                              defaultValue=''
                              error={!!errors.userId}
                              helperText={errors.userId?.message}
                            >
                              {users.map((option) => (
                                <MenuItem key={option.id} value={option.id}>
                                  {option.email}
                                </MenuItem>
                              ))}
                            </TextField>
                        </Box>
                        <label htmlFor="myImage" style={{ display: 'inline-block' }}>
                            <input
                                type="file"
                                name="image"                                
                                id="myImage"
                                accept="image/*"
                                onChange={(event) => {
                                    setSelectedImage(event.target.files[0]);
                                    checkImage(event.target.files[0]);
                                }}
                                style={{ display: 'none' }}
                            />
                            <Button variant="contained" component="span">
                                Foto del perro
                            </Button>
                            {selectedImage && (
                                <span style={{ marginLeft: '0.5rem' }}>{selectedImage.name}</span>
                            )}
                        </label>
                        <LoadingButton
                            type="submit"
                            color="secondary"
                            size='large'
                            fullWidth
                            sx={loginBtnStyle}
                            loading={loadingLogin}
                        >
                            Cargar Perro
                        </LoadingButton>
                    </form>
                </Grid>

                <Grid item xs={1} sm={1} md={2} lg={3} xl={4}></Grid>
            </Grid>
            <Grid item xs={10} sm={10} md={8} lg={6} xl={4} sx={logModalStylesRight}>
                <Typography justifyContent={"center"}>Modificar Libreta</Typography>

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
                            onCellClick={(p) => {handleCellClick(p)}} 
                            localeText={esESGrid}
                        />
                    </Box>
                </Card>
            </Grid>



        </>
    )
};