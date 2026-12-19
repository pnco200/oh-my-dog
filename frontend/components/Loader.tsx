import { Box, Grid, Typography } from "@mui/material";
import Modal from '@mui/material/Modal';
import CircularProgress from '@mui/material/CircularProgress';
import { LoaderProps } from "../interfaces";

export default function Loader({open }: LoaderProps) {
    let modalStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width:'21rem',
        height:'21rem',
        bgcolor: 'rgba(0, 0, 0, 1)',
        border: '2px solid #9dd3de',
        outline: 'none',
        boxShadow: 24,
        p: 4,
        borderRadius: '1.25rem',
    };

    return (
        <Modal open={open}>
            <Box sx={modalStyle}>
                <Grid container>
                    <Grid item xl={1.5} />
                    <Grid 
                        item 
                        xl={9} 
                        sx={{display: 'flex', flexDirection: 'column', gap:'2rem', textAlign: 'justify'}}
                    >
                        <Typography 
                            style={{
                                fontFamily: "'Work Sans', sans-serif !important",
                                alignSelf: 'center', 
                                fontSize: '1.5rem'
                            }} 
                            variant="h4" 
                            fontWeight="bold" 
                            mb="5px" 
                            color="white"
                        >
                            CARGANDO
                        </Typography>
                        <Box sx={{ display: 'flex', alignSelf: 'center', marginTop: '1rem', marginBottom: '1rem'}}>
                            <CircularProgress size={'10rem'} sx={{color: '#139ab7 !important'}} />
                        </Box>
                        <Typography 
                            style={{
                                fontFamily: "'Source Sans Pro', arial, sans-serif !important",
                                alignSelf: 'center', 
                                fontSize: '1rem'
                            }} 
                            variant="h5" 
                            fontWeight="bold" 
                            mb="5px" 
                            color="white"
                        >
                            Por favor espere mientras procesamos su solicitud
                        </Typography>
                    </Grid>
                    <Grid item xl={1.5} />
                </Grid>
            </Box>
        </Modal>
    );
};
