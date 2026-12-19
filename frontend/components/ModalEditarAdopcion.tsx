import { useState } from 'react';
import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Modal, Card, Box,FormControl,Grid, Container,AlertColor, Snackbar, Alert } from '@mui/material';
import { UuiModalProps } from '../interfaces';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateField } from '@mui/x-date-pickers/DateField';
import dayjs, { Dayjs } from "dayjs";
import Cookies from 'js-cookie';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function ModalEditarAdopcion ({ onClose,idAdopcion,adopciones, fetchAdopciones}) {
    const [snackbarMessage, setSnackbarMessage] = React.useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<AlertColor>();

    const modalStyle = {
        color: 'white !important', 
        backgroundColor: '#472c1b !important',
    };

    const modalBtn = {
        background: '#472c1b',
        border: "1px solid white",
        color: "white",
        "&:hover": {
            color: '#afdbe5'
        }
    };

    const borderGreen = '1px solid #0c98b6';

    
    const router = useRouter();
    const adopcionEncontrada = adopciones.find((adopcion) => adopcion.id === idAdopcion);

    const [nombrePerroValue, setNombrePerroValue] = useState(adopcionEncontrada.dogName);
    const [razaValue, setRazaValue] = useState(adopcionEncontrada.dogRace);
    const [colorValue, setColorValue] = useState(adopcionEncontrada.dogColor);
    const [nacimientoValue, setNacimientoValue] = useState(dayjs(adopcionEncontrada.birthDate));
    const [historialValue, setHistorialValue] = useState(adopcionEncontrada.dogHistory);
    const [detalleValue, setDetalleValue] = useState(adopcionEncontrada.dogDetail);
    const [nombreContactoValue, setNombreContactoValue] = useState(adopcionEncontrada.contactName);
    const [correoContactoValue, setCorreoValue] = useState(adopcionEncontrada.contactEmail);
    const [telefonoContactoValue, setTelefonoValue] = useState(adopcionEncontrada.contactPhone);
    


    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };
    const [camposCompletos, setCamposCompletos] = React.useState(false);

    const [adopciones2, setAdopciones] = React.useState([]);
  
    const handleNombrePerroChange = (event) => {
        setNombrePerroValue(event.target.value);
    }
    const handleRazaChange = (event) => {
        setRazaValue(event.target.value);
    }
    const handleColorChange = (event) => {
        setColorValue(event.target.value);
    }

    const handleHistorialChange = (event) => {
        setHistorialValue(event.target.value);
    }
    const handleDetalleChange = (event) => {
        setDetalleValue(event.target.value);
    }

    const handleNombreContactoChange = (event) => {
        setNombreContactoValue(event.target.value);
    }

    const handleTelefonoChange = (event) => {
        setTelefonoValue(event.target.value);
    }

    const handleCorreoChange = (event) => {
        setCorreoValue(event.target.value);
    }

    const EditarAdopcion = async () => {
        const token = Cookies.get("token")
        const DatosAdopcion = {
            adoptionId: idAdopcion,
            birthDate: nacimientoValue.toISOString(),
            dogName: nombrePerroValue,
            dogColor: colorValue,
            dogHistory: historialValue,
            dogRace: razaValue,
            dogDetail: detalleValue,
            contactName: nombreContactoValue,
            contactPhone: telefonoContactoValue,
            contactEmail: correoContactoValue,
            token: token,
        }
        try {

            const response = await axios.post("http://localhost:3000/ing/adoption/createAdoption", DatosAdopcion);
            setSnackbarOpen(true);
            setSnackbarMessage('ADOPCIÓN EDITADA CON ÉXITO.');
            setSnackbarSeverity("success");
            fetchAdopciones();
            await delay(3000);
            router.reload();
            onClose();

        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    }

    const handleCancelar = () => {
        onClose();
    };


    const handleButtonClick = () => {
        const currentDate = dayjs();
        const selectedDate = dayjs(nacimientoValue);

        const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isCorreoValido = correoRegex.test(correoContactoValue);
        if (!isCorreoValido) {
            setSnackbarOpen(true);
            setSnackbarMessage('EL CORREO NO ES VÁLIDO');
            setSnackbarSeverity("error");
            return;
        }
        
        if (selectedDate.isAfter(currentDate, 'day')) {
            setSnackbarOpen(true);
            setSnackbarMessage('LA FECHA NO PUEDE SER FUTURA');
            setSnackbarSeverity("error");
            return;
        }

        if (nombrePerroValue && razaValue && colorValue && historialValue && detalleValue && nombreContactoValue && telefonoContactoValue && correoContactoValue && nacimientoValue) {
          setCamposCompletos(true);
          EditarAdopcion()
        } else {
          setCamposCompletos(false);
          setSnackbarOpen(true);
          setSnackbarMessage('FALTA COMPLETAR ALGÚN CAMPO');
          setSnackbarSeverity("error");
          return;
        }
    }
    return (
    <Grid m={2}>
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
        <Modal open={true} onClose={onClose}>
            <Grid style={{ backgroundColor: 'white' }}>
            <Card>
            <Grid container spacing={1}>
                <Grid item xs={6}>
                    <FormControl fullWidth>
                        <label id="NombrePerroModal">Nombre del perro</label>
                        <TextField id="NombrePerroModalText"  value={nombrePerroValue} onChange={handleNombrePerroChange}/>
                    </FormControl>
                </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="RazaModal">Raza</label>
                    <TextField id="RazaModalText" value={razaValue} onChange={handleRazaChange} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="ColorModal">Color</label>
                    <TextField id="ColorModalText"value={colorValue} onChange={handleColorChange} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="HistorialModal">Historial</label>
                    <TextField id="HistorialModalText" value={historialValue} onChange={handleHistorialChange} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="DetalleModal">Detalle</label>
                    <TextField id="DetalleModalText" value={detalleValue} onChange={handleDetalleChange} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="NombreContactoModal">Nombre de la persona o lugar a cargo</label>
                    <TextField id="NombreContactoModalText" value={nombreContactoValue} onChange={handleNombreContactoChange} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="TelefonoModal">Teléfono</label>
                    <TextField id="TelefonoModalText" value={telefonoContactoValue} onChange={handleTelefonoChange} inputProps={{type: 'number'}} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <label id="CorreoModal">Correo</label>
                    <TextField id="CorreoModaltext" value={correoContactoValue} onChange={handleCorreoChange} />
                </FormControl>
            </Grid>
            <Grid item xs={6}>
                
                <FormControl fullWidth>
                    
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateField
                                id="FechaDeNacimientoDate"
                                label="Fecha de Nacimiento"
                                format="DD/MM/YYYY"
                                value={nacimientoValue}
                                onChange={(date) => setNacimientoValue(date)}
                                disableFuture
                                onError={() =>{
                                    setSnackbarMessage('Asegurese de que la fecha nacimiento sea menor a la fecha actual y menor al 01/01/2100');
                                    setSnackbarSeverity("info");
                                    setSnackbarOpen(true);
                                }}
                            />
                    </LocalizationProvider>
                </FormControl>
            </Grid>

            </Grid>
            <Box sx={{ display: "flex", justifyContent: "center", margin: 2}}>
                <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white', marginRight:'10px'}} onClick={handleCancelar}>Cancelar</Button>
                <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }}onClick={handleButtonClick}>Guardar</Button>
            </Box>
            </Card>
            </Grid>
        </Modal>
    </Grid>
    )
};
