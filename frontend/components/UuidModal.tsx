import { useState } from 'react';
import { 
    Button, Dialog, DialogActions, DialogContent, 
    DialogTitle, TextField 
} from '@mui/material';
import { UuiModalProps } from '../interfaces';

export default function UuidModal({ 
    isOpen, loader, setInputUuid, setManualUuid, 
    setIsOpen, setBtnLoading, setLoader
}: UuiModalProps) {
    const [code, setCode] = useState<string>('');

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

    const handleSave = () => {
        if(code){
            setInputUuid(code);
            setManualUuid(true);
            setCode('');
        }
    };

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setCode(event.target.value);
    };

    const handleClose = () => {
        setBtnLoading(false);
        setIsOpen(false);
    };
    
    return (
        <Dialog open={isOpen} onClose={handleClose}>
            <DialogTitle 
                sx={{
                    ...modalStyle, 
                    borderTop: borderGreen, 
                    borderLeft: borderGreen, 
                    borderRight: borderGreen
                }}
            >
                Agregue un mensaje de porque rechazo el turno
            </DialogTitle>
            <DialogContent 
                sx={{ 
                    ...modalStyle, 
                    minWidth: '300px',
                    borderLeft: borderGreen, 
                    borderRight: borderGreen
                }}
            >
                <TextField
                    sx={{
                        "& .MuiInputBase-input": {
                            color: "white !important",
                            border: "1px solid #afdbe5 !important"
                        }
                    }}
                    autoFocus
                    margin="dense"
                    placeholder='Ingresar Motivo'
                    type="text"
                    fullWidth
                    value={code}
                    onChange={handleInputChange}
                />
            </DialogContent>
            <DialogActions 
                sx={{
                    ...modalStyle,
                    borderLeft: borderGreen, 
                    borderRight: borderGreen,
                    borderBottom: borderGreen,
                }}
            >
                <Button sx={modalBtn} onClick={handleClose}>
                    Cancelar
                </Button>
                <Button sx={modalBtn} onClick={handleSave}>
                    Agregar
                </Button>
            </DialogActions>
        </Dialog>
    );
};
