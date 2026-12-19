import DisplayName from "react-accessible-accordion/dist/types/helpers/DisplayName";
import * as React from 'react';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef, GridValueGetterParams } from '@mui/x-data-grid';
import Card from '@mui/material/Card';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { Header } from '../../components/Header';
import Button from '@mui/material/Button';
import { Stack, TextField, AlertColor, Snackbar, Alert, Container } from "@mui/material";
import { useRouter } from 'next/router';
import axios from 'axios';
import Cookies from 'js-cookie';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateField } from '@mui/x-date-pickers/DateField';
import dayjs, { Dayjs } from "dayjs";
import { CommentsDisabledOutlined } from "@mui/icons-material";
import { esESGrid } from "../../components/GridEsp";
import { AuthContext } from "../../context";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";


const columns: GridColDef[] = [
    { field: 'dia', headerName: 'DÍA', width: 200, headerAlign:'center', align:'center' },

    {field: 'perro',headerName: 'PERRO',width: 200, headerAlign:'center', align:'center'},

    {field: 'turno',headerName: 'TURNO',width: 200, headerAlign:'center', align:'center'},
    
    {field: 'motivo', headerName:'MOTIVO', width:200, headerAlign:'center', align:'center'},

    {field: 'confirmado',headerName: 'ESTADO',width: 200, headerAlign:'center', align:'center'},

    {field: 'observaciones',headerName: 'OBSERVACIONES',width: 700, headerAlign:'left', align:'left'},
  ];
  





export default function TurnosPage() {

    const router = useRouter();
    const { checkRole } = React.useContext(AuthContext);
    const [loadingPage, setLoadingPage] = React.useState<boolean>(true);

    const VolverAlMenu = () => {
        router.push('/user/menu');
     };

    const [rol, setRol] = React.useState<String>("");
    const [motivo, setMotivo] = React.useState([]);
    const [selectedMotivo, setSelectedMotivo] = React.useState("");
    const [motivoSelectComplete, setMotivoSelectComplete] = React.useState(false);
    const [discount, setDiscount] = React.useState<number>(0);
    const [dia, setDia] = React.useState<Dayjs | null>(null);
    const [selectedDia, setSelectedDia] = React.useState("");
    const [diaSelectComplete, setDiaSelectComplete] = React.useState(false);

    const [franjaHoraria, setFranjaHoraria] = React.useState('');
    const [selectedFranjaHoraria, setSelectedFranjaHoraria] = React.useState("");
    const [franjaHorariaSelectComplete, setFranjaHorariaSelectComplete] = React.useState(false);
    
    const [perro, setPerro] = React.useState([]);
    const [selectedPerro, setSelectedPerro] = React.useState("");
    const [perroSelectComplete, setPerroSelectComplete] = React.useState(false);

    const [turnos, setTurnos] = React.useState([]);

    const [camposCompletos, setCamposCompletos] = React.useState(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<AlertColor>();
  
     const [loadingTurno, setLoadingTurno] = React.useState<boolean>(false);

    const rows = turnos.map(data => ({
        id: data.id,
        dia: new Date(data.date).toLocaleDateString("es-AR") ,
        perro: data.dog.name,
        turno: data.isMorning ? 'TURNO MAÑANA' : 'TURNO TARDE',
        motivo: data.motive.name,
        confirmado: data.isConfirmed ? 'CONFIRMADO' : data.message ? 'RECHAZADO' : 'PENDIENTE',
        observaciones: data.message ? data.message: '--',
    }));


    React.useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (!res) {
                router.push("/auth/login");
            } else if (res.includes("Admin")) {
                router.push("/admin/menu");
            }
            setLoadingPage(false);
        })()
        fetchMotivo();
        fetchPerrosUsuario();
        fetchTurnos();
        fetchDescuento();
    }, []);

    const fetchMotivo = async () => {
    try{
        const response = await axios.get('http://localhost:3000/ing/appointment/getAllMotives');
        setMotivo(response.data.body);
    }catch (error){
        console.log('Error');
    }
    };

    const fetchDescuento = async () => {
        try{
            const response = await axios.get(`http://localhost:3000/ing/appointment/getDiscountOfUser/${Cookies.get("token")}`);
            setDiscount(response.data.body);
        }catch (error){
            console.log('Error');
        }
    };
    const fetchPerrosUsuario = async () =>{
        const token: any = Cookies.get("token");
        if(!token){
            return null;
        }        
        try{
            const response = await axios.get("http://localhost:3000/ing/dogs/getDogsOfUser/" + token);
            if(response.status == 204){
                setSnackbarOpen(true);
                setSnackbarMessage('Usted no tiene perros cargados en el sistema');
                setSnackbarSeverity("warning");
                setPerro([]);
            }else{
                setPerro(response.data.body);
            }
        }
        catch(error){
            console.log('Error');
            return null
        }
    };

    const fetchTurnos = async () => {
        const token: any = Cookies.get("token")

        if(!token){
            setLoadingTurno(false);
            return null;
        }
        try{
            const response = await axios.get("http://localhost:3000/ing/appointment/getAppointmentsOfUser/" + token);
            if(response.data.status == 200){
                setTurnos(response.data.body);
            } else {
                setTurnos([]);
            }
        }
        catch(error){
            console.log('Error');
            setLoadingTurno(false);
            return null;
        }
        setLoadingTurno(false);
    };

    const GuardarTurno = async () => {
        const token = Cookies.get("token")
        var franja = true;
        if(selectedFranjaHoraria == "Franja Mañana - 8:00 a 13:00 hs - Lunes a Sabados") {
             franja = true;
        }else{
            franja = false;
        }
        const DatosTurno = {
            motiveId: selectedMotivo,
            isMorning: franja,
            date: selectedDia,
            token: token,
            dogId: selectedPerro,
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/appointment/createAppointment", DatosTurno);
            setSnackbarOpen(true);
            setSnackbarMessage('TURNO SOLICITADO CON ÉXITO.');
            setSnackbarSeverity("success");
            fetchTurnos();
        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
            setLoadingTurno(false);
        }
    };


    const handleMotivoChange  = (event) => {
        setSelectedMotivo(event.target.value);
        setMotivoSelectComplete(Boolean(event.target.value));
      };

    const handleChangeFranjaHoraria = (event) => {
        setSelectedFranjaHoraria(event.target.value);
        setFranjaHorariaSelectComplete(Boolean(event.target.value));
      };

    const handleChangeDia = (newDate) => {
        setSelectedDia(newDate);
        setDiaSelectComplete(Boolean(newDate));
    }

    const handlePerroChange  = (event) => {
        setSelectedPerro(event.target.value);
        setPerroSelectComplete(Boolean(event.target.value));
      };

    const handleButtonClick = () => {
        setLoadingTurno(true);
        const currentDate = dayjs();
        const selectedDate = dayjs(selectedDia);

        if(selectedDate.isBefore(currentDate, 'day')){
            setLoadingTurno(false);
            setSnackbarOpen(true);
            setSnackbarMessage('LA FECHA SELECCIONADA NO PUEDE SER ANTERIOR A LA ACTUAL');
            setSnackbarSeverity("error");
            return;
        }else{ // la fecha es mayor o igual a la actual
            if((selectedDate.day() == 6) && (selectedFranjaHoraria == "Franja Tarde - 15:00 a 20:00 hs - Lunes a Viernes")){
                setLoadingTurno(false);
                setSnackbarOpen(true);
                setSnackbarMessage('EL DÍA ES SÁBADO Y NO ATENDEMOS POR LA TARDE');
                setSnackbarSeverity("error");
                return;
            }
            if(selectedDate.day() == 0){
                setLoadingTurno(false);
                setSnackbarOpen(true);
                setSnackbarMessage('NO ATENDEMOS LOS DOMINGOS');
                setSnackbarSeverity("error");
                return;
            }
        }
        if (selectedMotivo && selectedFranjaHoraria && selectedDia && selectedPerro) {
          setCamposCompletos(true);
          GuardarTurno();
        } else {
            setLoadingTurno(false);
          setCamposCompletos(false);
          console.log("CAMPO INCOMPLETO");
          setSnackbarOpen(true);
          setSnackbarMessage('FALTA COMPLETAR ALGÚN CAMPO');
          setSnackbarSeverity("error");
          return;
        }
    }

    return(
        <>
        <Loader open={loadingPage}></Loader>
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
        <div>
            <Header rol={"user"}/>
        </div>
    
    {
        perro && perro.length > 0 ?
            <Card style={{backgroundColor: "white"}}>
        <Box sx={{ minWidth: 50 , margin: 2}}>
            <FormControl fullWidth>
                <label id="Motivo">Motivo*</label>
                    <Select id="MotivoSelect" label="Motivo" value={selectedMotivo} onChange={handleMotivoChange}>
                        {motivo.map(option => (
                            <MenuItem  key={option.id} value={option.id}>
                                {option.name} - {discount ? option.price - discount <= 0 ? "Gratis por descuento!" : "Precio: $" + option.price + " Descuento: $" + discount : option.price - discount <= 0 ? "Gratis por descuento!" : "Precio: $" + option.price + " Descuento: N/A"  }
                            </MenuItem >
                        ))}
                    </Select>
            </FormControl>
        </Box>   

        <Box sx={{ minWidth: 100 , margin:2 }}>
            <FormControl fullWidth>
                <label id="Dia">Día*</label>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                     <Container>
                        <DateField id="diaSelect" label="Dia-Mes-Año" value={dia} onChange={handleChangeDia} format="DD/MM/YYYY" disablePast onError={() =>{
                                  setSnackbarMessage('Asegurese de que la fecha del turno sea mayor a la fecha actual y menor al 01/01/2100');
                                  setSnackbarSeverity("info");
                                  setSnackbarOpen(true);
                        }}/>
                    </Container>     
                </LocalizationProvider>
            </FormControl>
        </Box>

        <Box sx={{ minWidth: 100 , margin:2 }}>
            <FormControl fullWidth>
                <label id="FranjaHoraria">Franja Horaria*</label>
                <Select id="FranjaSelect" label="FranjaHoraria" value={selectedFranjaHoraria} onChange={handleChangeFranjaHoraria}>
                    <MenuItem value="Franja Mañana - 8:00 a 13:00 hs - Lunes a Sabados">Franja Mañana - 8:00 a 13:00 hs - Lunes a Sábados</MenuItem>
                    <MenuItem value="Franja Tarde - 15:00 a 20:00 hs - Lunes a Viernes">Franja Tarde - 15:00 a 20:00 hs - Lunes a Viernes</MenuItem>
                </Select>
            </FormControl>
        </Box>           

        <Box sx={{ minWidth: 100 , margin:2 }}>
            <FormControl fullWidth>
                <label id="Perro">Perro*</label>
                <Select id="PerroSelect" label="Perro" value={selectedPerro} onChange={handlePerroChange}>
                        {perro.map(option => (
                            <MenuItem  key={option.id} value={option.id}>
                                {option.name}
                            </MenuItem >
                        ))}
                    </Select>
            </FormControl>
        </Box> 
        <Box sx={{margin:2, display:"flex", justifyContent:"center", alignItems:"center"}}>
        <LoadingButton loading={loadingTurno} variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleButtonClick} disabled={perro.length <= 0}>Solicitar Turno</LoadingButton>
        </Box>
            </Card>
            
        :
        <>
        </>
    }


        <Card sx={{ width: '100%' }}>
        <Box sx={{ height: 319, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 4,
                        },
                    },
                }}
                pageSizeOptions={[6]}
                disableRowSelectionOnClick
                localeText={esESGrid}
            />
        </Box>
        </Card>
        </>

    )
}


