import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Modal, Card, Box,FormControl } from '@mui/material';
import { UuiModalProps } from '../interfaces';

export default function ModalInfoContacto ({ onClose, idAdopcion, adopciones}) {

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

    const adopcionEncontrada = adopciones.find((adopcion) => adopcion.id === idAdopcion);

    const handleCancelar = () => {
        onClose();
    };

    return (
    <>
        <Modal open={true} onClose={onClose}>
            <Card style={{ backgroundColor: 'white' }}>
                <Box sx={{ minWidth: 50, margin: 2 }}>
                    <FormControl fullWidth>
                        <label id="NombrePersona">Nombre de la persona o lugar a cargo</label>
                        <TextField id="NombrePersonaText" value={adopcionEncontrada.contactName}>
                        </TextField>
                    </FormControl>
                </Box>

                <Box sx={{ minWidth: 50, margin: 2 }}>
                    <FormControl fullWidth>
                        <label id="Correo">Correo</label>
                        <TextField id="CorreoText" value={adopcionEncontrada.contactEmail} />
                    </FormControl>
                </Box>

                <Box sx={{ minWidth: 50, margin: 2 }}>
                    <FormControl fullWidth>
                        <label id="Telefono">Teléfono</label>
                        <TextField id="TelefonoText" value={adopcionEncontrada.contactPhone} />
                    </FormControl>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "center", margin: 2 }}>
                    <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleCancelar}>Cancelar</Button>
                </Box>
                
            </Card>
        </Modal>
    </>
    )
};
