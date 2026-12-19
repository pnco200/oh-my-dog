import { useState } from 'react';
import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Modal, Card, Box,FormControl,AlertColor, Snackbar, Alert,Grid, Select, MenuItem } from '@mui/material';
import { UuiModalProps } from '../interfaces';
import Cookies from 'js-cookie';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function ModalEditarBusqueda ({ onClose, idBusqueda, busquedas,fetchPublicaciones}) {

    const router = useRouter();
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

    const busquedaEncontrada = busquedas.find((adopcion) => adopcion.id === idBusqueda);

    const [descripcionValue, setDescripcionValue] = useState(busquedaEncontrada.description);
    const [contactoValue, setContactoValue] = useState(busquedaEncontrada.contact);
    var valor = busquedaEncontrada.isLost;
    const [selectorValue, setSelectorValue] = useState(valor === true ? "Perdido" : "Encontrado");

    const [camposCompletos, setCamposCompletos] = React.useState(false);

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    const handleDescripcionChange = (event) => {
        setDescripcionValue(event.target.value);
    }
    const hanldeContactoChange = (event) => {
        setContactoValue(event.target.value);
    }
    const handleEstadoChange = (event) => {
        const newValue = event.target.value;
        setSelectorValue(newValue);
    }

    const handleCancelar = () => {
        onClose();
    };

    const EditarPublicacion = async () => {
        const token = Cookies.get("token")
        const DatosPublicacion = {
            foundLostId: idBusqueda,
            description: descripcionValue,
            contact: contactoValue,
            token: token,
        }
        try {

            const response = await axios.put("http://localhost:3000/ing/foundlost/updateFoundLost", DatosPublicacion);
            setSnackbarOpen(true);
            setSnackbarMessage('PUBLICACIÓN EDITADA CON ÉXITO.');
            setSnackbarSeverity("success");
            fetchPublicaciones();
            await delay(3000);
            router.reload();
            onClose();

        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    }

    const handleButtonClick = () => {
        if (descripcionValue && contactoValue && selectorValue) {
          setCamposCompletos(true);
          EditarPublicacion()
        } else {
          setCamposCompletos(false);
          setSnackbarOpen(true);
          setSnackbarMessage('FALTA COMPLETAR ALGÚN CAMPO');
          setSnackbarSeverity("error");
          return;
        }
    };

    return (
        <>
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
                            <label id="DescripcionModal">Descripción</label>
                            <TextField id="DescripcionModalText"  value={descripcionValue} onChange={handleDescripcionChange}/>
                        </FormControl>
                    </Grid>
    
                <FormControl fullWidth>
                    <label id="SelectorDeEstado">Seleccione una opcion</label>
                    <Select id="Selector" label="Perdido o Encontrado" value={selectorValue} onChange={handleEstadoChange} readOnly>
                        <MenuItem value="Perdido">Perdido</MenuItem>
                        <MenuItem value="Encontrado">Encontrado</MenuItem>
                    </Select>
                </FormControl>

                <Grid item xs={6}>
                    <FormControl fullWidth>
                        <label id="ContactoModal">Contacto</label>
                        <TextField id="ContactoModalValue" value={contactoValue} onChange={hanldeContactoChange} />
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
        </>
    )
};
