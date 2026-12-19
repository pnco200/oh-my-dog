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
import { Stack, TextField, AlertColor, Snackbar, Alert, Container, Grid } from "@mui/material";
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
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import ModalInfoContacto from '../../components/ModalInfoContacto';
import ModalEditarAdopcion from '../../components/ModalEditarAdopcion';



export default function AdopcionPage() {

    const columns: GridColDef[] = [
        { field: 'nombrePerro', headerName: 'NOMBRE DEL PERRO', width: 150, headerAlign:'center', align:'center', },
        
        { field: 'raza', headerName: 'RAZA', width: 150, headerAlign:'center', align:'center',  },

        { field: 'color', headerName: 'COLOR', width: 150, headerAlign:'center', align:'center' },
    
        { field: 'fechaNacimiento', headerName: 'FECHA DE NACIMIENTO', width: 200, headerAlign:'center', align:'center' },
    
        { field: 'historial', headerName: 'HISTORIAL', width: 250, headerAlign:'center', align:'center' },
    
        { field: 'detalle', headerName: 'DETALLE', width: 250, headerAlign:'center', align:'center' },
    
        {field: 'cerrar',headerName: 'ADOPTAR',width: 150, headerAlign:'center', align:'center',renderCell: (params) => {
    
            const BotonCerrarAdopcion = async (row) =>  {
                const adopcionEncontrada = adopciones.find((adopcion) => adopcion.id === row.id);

                onChangeCerrarAdopcion(adopcionEncontrada.id);
                await delay(3000);
                router.reload();

              };

              return (
                <Button sx={{ backgroundColor: '#f1965b', color: 'white'}} onClick={() => BotonCerrarAdopcion(params.row)} disabled={rol == "Visitor" ? true : false || userId != params.row.userId || params.row.estado == 'ADOPTADO'}> ADOPTADO </Button>
              );
        }},
    
        {field: 'estado',headerName: 'ESTADO',width: 150, headerAlign:'center', align:'center'},
        
        {field: 'editar', headerName:'EDITAR', width:150, headerAlign:'center', align:'center', renderCell: (params) =>{
            const BotonEditarAdopcion = (row) => {
                    setModalEditarAdopcion(true);
                    setAdopcionSeleccionada(row);
                    setIdAdopcion(row.id);
                };
            return (
            <Grid>
                <Button sx={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }} onClick={() => BotonEditarAdopcion(params.row)} disabled={rol == "Visitor" ? true : false || userId != params.row.userId || params.row.estado == 'ADOPTADO' }>EDITAR</Button>
            </Grid>
            );
          },
        },
    
        {field: 'informacionDeContacto', headerName:'INFORMACION DE CONTACTO', width:250, headerAlign:'center', align:'center', renderCell: (params) =>{
            const BotonAccederInfoContacto = (row) => {
                setModalInfoContactoOpen(true);
                setAdopcionSeleccionada(row);
                setIdAdopcion(row.id);
            };
            return (
                <>
                <Button sx={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }} onClick={() => BotonAccederInfoContacto(params.row)}>VER INFO DE CONTACTO</Button>
                {modalInfoContactoOpen && (<ModalInfoContacto onClose={() => setModalInfoContactoOpen(false)} idAdopcion={idAdopcion} adopciones={adopciones}/>)}
                </>
            );
          },
        },

        {field: 'darDeBaja', headerName: 'DAR DE BAJA', width: 150, headerAlign: 'center', align: 'center', renderCell(params) {
            const BotonDarDeBaja = (row) => {
                const adopcionEncontrada = adopciones.find((adopcion) => adopcion.id === row.id);

                BorrarAdopcion(adopcionEncontrada.id);
            };
            return (
                <Grid>
                    <Button sx={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }} onClick={() => BotonDarDeBaja(params.row)} disabled={rol == "Visitor" ? true : false || userId != params.row.userId }>DAR DE BAJA</Button>
                </Grid>
            );
        },
        },

        {field: 'userId',headerName: 'USER ID',width: 150, headerAlign:'center', align:'center'},
    ];



    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

    const router = useRouter();
    const [rol, setRol] = React.useState<String>("");
    const { checkRole } = React.useContext(AuthContext);

    const [nombrePerro, setNombrePerro] = React.useState("");
    const [raza, setRaza] = React.useState("");
    const [color, setColor] = React.useState("");

    const [selectedDia, setSelectedDia] = React.useState();

    const [historial, setHistorial] = React.useState("");
    const [detalle, setDetalle] = React.useState("");
    const [nombreContacto, setNombreContacto] = React.useState("");
    const [telefono, setTelefono] = React.useState("");
    const [correo, setCorreo] = React.useState("");


    const [camposCompletos, setCamposCompletos] = React.useState(false);

    const [idAdopcion, setIdAdopcion] = React.useState(0);

    const [loadingPage, setLoadingPage] = React.useState<boolean>(true);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<AlertColor>();

    const [adopcionStatus, setAdopcionStatus] = React.useState<boolean>(true);
    const [disabled, setDisabled] = React.useState<boolean>();
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [modalInfoContactoOpen, setModalInfoContactoOpen] = React.useState(false);
    const [modalEditarAdopcion, setModalEditarAdopcion] = React.useState(false);


    const [adopciones, setAdopciones] = React.useState([]);
    const [adopcionSeleccionada, setAdopcionSeleccionada] = React.useState();

    const [adopcionesUsuario, setAdopcionesUsuario] = React.useState([]);
    const [usuarios, setUsuarios] = React.useState([]);

    const [isAdopcionCerradaMap, setIsAdopcionCerradaMap] = React.useState({});

    const [userId, setUserId] = React.useState();


    const [botonEditar, setBotonEditar] = React.useState([true]);
    const [botonCerrar, setBotonCerrar] = React.useState([true]);


    const rows = adopciones ? adopciones.map(data => ({
        id: data.id,
        nombrePerro: data.dogName,
        raza: data.dogRace,
        color: data.dogColor,
        fechaNacimiento:new Date(data.birthDate).toLocaleDateString("es-AR"),
        historial: data.dogHistory,
        detalle: data.dogDetail,
        estado: data.isAdopted == false ? 'PENDIENTE' : 'ADOPTADO' ,
        userId: data.creator.id,
    }))
    .sort((a, b) => {
        if (a.estado === 'PENDIENTE' && b.estado === 'ADOPTADO') {
          return -1; // a debe colocarse antes que b
        }
        if (a.estado === 'ADOPTADO' && b.estado === 'PENDIENTE') {
          return 1; // a debe colocarse después que b
        }
        return 0; // no se cambia el orden
    }) : [];

    const rowsUsuario = adopcionesUsuario ? adopcionesUsuario.map(data => ({
        id: data.id,
        nombrePerro: data.dogName,
        raza: data.dogRace,
        color: data.dogColor,
        fechaNacimiento: new Date(data.birthDate).toLocaleDateString("es-AR"),
        historial: data.dogHistory,
        detalle: data.dogDetail,
        estado: data.isAdopted == false ? 'PENDIENTE' : 'ADOPTADO' ,
        userId: data.creator.id,
    }))
    .sort((a, b) => {
        if (a.estado === 'PENDIENTE' && b.estado === 'ADOPTADO') {
          return -1; // a debe colocarse antes que b
        }
        if (a.estado === 'ADOPTADO' && b.estado === 'PENDIENTE') {
          return 1; // a debe colocarse después que b
        }
        return 0; // no se cambia el orden
    }) : [];

    React.useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (!res) {
                setRol("Visitor");
            } else if (res.includes("Admin")) {
                router.push("/admin/menu");
            }
            setLoadingPage(false);
        })()
        fetchAdopciones();
        GetUserToken();
        fetchUsuarios();
    }, []);


    const fetchAdopciones = async () => {
        try{
            const response = await axios.get('http://localhost:3000/ing/adoption/getAllAdoptions');
            setAdopciones(response.data.body);
            const savedState = localStorage.getItem('isAdopcionCerradaMap');
                if (savedState) {
                    setIsAdopcionCerradaMap(JSON.parse(savedState));
                }
        }catch (error){
        }
    };

    const fetchAdopcionesUsuario = async () =>{
        const token: any = Cookies.get("token");
        if(!token){
            return null;
        }        
        try{
            const response = await axios.get('http://localhost:3000/ing/adoption/getAdoptionsOfUser/' + token);
            if(response.status == 204){
                setSnackbarOpen(true);
                setSnackbarMessage('Usted no realizó ninguna adopción.');
                setSnackbarSeverity("warning");
                setAdopcionesUsuario([]);
            }else{
                setAdopcionesUsuario(response.data.body);
            }
        }
        catch(error){
            console.log('Error');
            return null
        }
    };

    const fetchUsuarios = async () => {
        try {
            const response = await axios.get("http://localhost:3000/ing/auth/getAllUsers");
            if(response.data.body.length > 0){
                setUsuarios(response.data.body);
            }else{
                setUsuarios(response.data.body);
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

    const AgregarAdopcion = async () => {
        const token = Cookies.get("token")
        const DatosAdopcion = {
            birthDate: selectedDia,
            dogName: nombrePerro,
            dogColor: color,
            dogHistory: historial,
            dogRace: raza,
            dogDetail: detalle,
            contactName: nombreContacto,
            contactPhone: telefono,
            contactEmail: correo,
            token: token,
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/adoption/createAdoption", DatosAdopcion);
            setSnackbarOpen(true);
            setSnackbarMessage('ADOPCIÓN AGREGADA CON ÉXITO.');
            setSnackbarSeverity("success");
            fetchAdopciones();
        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    };

    const DecodificarToken = (token) => {
        const parts = token.split('.');
        const decodedPart = atob(parts[1]);
        const decodedPayload = JSON.parse(decodedPart);
        return decodedPayload;
      };

    const AgregarAdopcionSinInfoContacto = async () => {
        const token = Cookies.get("token")
        const tokenDecodificado = DecodificarToken(token);
        fetchUsuarios();
        const usuarioEncontrado = usuarios.find((usuario) => usuario.id === tokenDecodificado.id);
        const DatosAdopcion = {
            birthDate: selectedDia,
            dogName: nombrePerro,
            dogColor: color,
            dogHistory: historial,
            dogRace: raza,
            dogDetail: detalle,
            contactName: usuarioEncontrado.name,
            contactPhone: usuarioEncontrado.phone_number,
            contactEmail: usuarioEncontrado.email,
            token: token,
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/adoption/createAdoption", DatosAdopcion);
            setSnackbarOpen(true);
            setSnackbarMessage('ADOPCIÓN AGREGADA CON ÉXITO.');
            setSnackbarSeverity("success");
            fetchAdopciones();
        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    };


    const onChangeCerrarAdopcion = async (adoptionId) => {
        try{
            const res = await axios.put("http://localhost:3000/ing/adoption/closeAdoption", {adoptionId});
            setSnackbarOpen(true);
            setSnackbarMessage('ADOPCIÓN CERRADA');
            setSnackbarSeverity("success");

        }
        catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage("OCURRIO UN ERROR");
            setSnackbarSeverity("error");
        }
    };

    const GetUserToken = async() => {
        const token: any = Cookies.get("token");
        if(!token){
            return null;
        }        
        try{
            const response = await axios.get("http://localhost:3000/ing/adoption/getUserToken/" + token);
            setUserId(response.data.body);
        }
        catch(error){
            console.log('Error');
            return null
        }
    }

    const handleButtonClick = () => {
        const currentDate = dayjs();
        const selectedDate = dayjs(selectedDia);

        const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isCorreoValido = correoRegex.test(correo);
        if (correo && !isCorreoValido){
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
        if (nombrePerro && raza && color && selectedDia && historial && detalle) {
            if (nombreContacto && telefono && correo) {
                setCamposCompletos(true);
                AgregarAdopcion();
            } else {
                setCamposCompletos(false);
                AgregarAdopcionSinInfoContacto();
            }
        } else {
            setCamposCompletos(false);
            setSnackbarOpen(true);
            setSnackbarMessage('FALTA UN CAMPO O TIENE UN FORMATO INVALIDO');
            setSnackbarSeverity("error");
            return;
        }
    }

    const BorrarAdopcion = async (adopcionId) => {
        const DatoRow = {
            adoptionId: adopcionId,
        }
        try{
            const response = await axios.delete("http://localhost:3000/ing/adoption/deleteAdoption", {data: DatoRow});
            setSnackbarOpen(true);
            setSnackbarMessage('ADOPCIÓN ELIMINADA CON ÉXITO.');
            setSnackbarSeverity("success");
            await delay(2500);
            router.reload();
            fetchAdopciones();
        }catch(error){
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    }

    const handleVerAdopcionesClick = () => {
        fetchAdopcionesUsuario();
    };

    const handleVerTodasAdopcionesClick = () => {
        setAdopcionesUsuario([]);
    };

    const handleNombrePerro = (event) => {
        setNombrePerro(event.target.value);
    };
    const handleRaza = (event) => {
        setRaza(event.target.value);
    };

    const handleColor = (event) => {
        setColor(event.target.value);
    };

    const handleChangeNacimiento = (newDate) => {
        setSelectedDia(newDate);
    };

    const handleHistorial = (event) => {
        setHistorial(event.target.value);
    };

    const handleDetalle = (event) => {
        setDetalle(event.target.value);
    };

    const handleNombreContacto = (event) => {
        setNombreContacto(event.target.value);
    };

    const handleTelefono = (event) => {
        setTelefono(event.target.value);
    };


    const handleCorreo = (event) => {
            setCorreo(event.target.value);

    };


    return(
        <>
        <Grid mt={10} position={"absolute"}>
            {modalEditarAdopcion && (<ModalEditarAdopcion onClose={() => setModalEditarAdopcion(false)} idAdopcion={idAdopcion} adopciones={adopciones} fetchAdopciones={fetchAdopciones}/>)}
        </Grid>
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
    <Grid mt={2} ml={2} mr={2}>
        <Card hidden={rol == "Visitor" ? true : false}>
        <Box sx={{ width: '100%'}}>
            <Grid container spacing={1}>
                <Grid item xs={6}>
                    <FormControl fullWidth>
                        <TextField id="NombrePerroText" label="Nombre del perro" value={nombrePerro} onChange={handleNombrePerro} />
                    </FormControl>
                </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <TextField id="RazaText" label="Raza" value={raza} onChange={handleRaza} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <TextField id="ColorText" label="Color" value={color} onChange={handleColor} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                
                <FormControl fullWidth>
                    
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateField
                                id="FechaDeNacimientoDate"
                                label="Fecha de Nacimiento"
                                format="DD/MM/YYYY"
                                value={selectedDia}
                                onChange={handleChangeNacimiento}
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

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <TextField id="HistorialText" label="Historial" value={historial} onChange={handleHistorial} />
                </FormControl>
            </Grid>

            <Grid item xs={6}>
                <FormControl fullWidth>
                    <TextField id="DetalleText" label="Detalle" value={detalle} onChange={handleDetalle} />
                </FormControl>
            </Grid>
            </Grid>
        </Box>
        </Card>
    </Grid>

    
    <Card style={{ backgroundColor: "white" }} hidden={rol == "Visitor" ? true : false}>
            <Box sx={{ minWidth: 50, margin: 2 }}>
                <FormControl fullWidth>
                    <TextField id="NombrePersonaText" label="Nombre" value={nombreContacto} onChange={handleNombreContacto}  />
                </FormControl>
            </Box>

            <Box sx={{ minWidth: 50, margin: 2 }}>
                <FormControl fullWidth>
                    <TextField id="CorreoText" label="Correo" value={correo} onChange={handleCorreo} />
                </FormControl>
            </Box>
      
            <Box sx={{ minWidth: 50, margin: 2 }}>
                <FormControl fullWidth>
                    <TextField id="TelefonoText" label="Teléfono" value={telefono} onChange={handleTelefono} inputProps={{type: 'number'}} />
                </FormControl>
            </Box>
    </Card>

    <Grid item xs={12} hidden={rol == "Visitor" ? true : false}>
        <Box sx={{ margin: 2, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleButtonClick}>Agregar Adopción</Button>
        </Box>
    </Grid>

    <Grid item xs={12} hidden={rol == "Visitor" ? true : false}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", margin: 2 }}>
            <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white', marginRight: '8px' }} onClick={handleVerAdopcionesClick}> Ver mis adopciones</Button>
            <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleVerTodasAdopcionesClick}> Ver todas las adopciones </Button>
        </Box>
    </Grid>

<Card sx={{ width: '100%' }}>
  <Box sx={{ height: 400, width: '100%' }}>
    <DataGrid
      rows={rowsUsuario.length > 0 ? rowsUsuario : rows}
      columns={columns}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 10,
          },
        },
      }}
      pageSizeOptions={[6]}
      disableRowSelectionOnClick
      localeText={esESGrid}
      columnVisibilityModel={{userId: false}}
    />
  </Box>
</Card>
    </>
)
};