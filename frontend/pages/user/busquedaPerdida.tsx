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
import axios, { AxiosRequestConfig } from 'axios';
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
import ModalEditarBusqueda from '../../components/ModalEditarBusqueda';

export default function BusquedaYPerdidaPage() {
    const columns: GridColDef[] = [
        { field: 'descripcion', headerName: 'DESCRIPCIÓN', width: 950, headerAlign:'center', align:'center' },
        
        { field: 'buscado', headerName: ' PERRO BUSCADO/PERDIDO', width: 250, headerAlign:'center', align:'center' },
    
        { field: 'contacto', headerName: 'CONTACTO', width: 150, headerAlign:'center', align:'center' },
   
        { field: 'cerrar', headerName: 'CERRAR', width: 100, headerAlign:'center', align:'center', renderCell(params) {
            const BotonCerrarPublicacion = async (row) =>  {
                const busquedaEncontrada = busquedas.find((busqueda) => busqueda.id === row.id);

                onChangeCerrarBusqueda(busquedaEncontrada.id, true);
                await delay(2500);
                router.reload();

              };

              return (
                <Button sx={{ backgroundColor: '#f1965b', color: 'white'}} onClick={() => BotonCerrarPublicacion(params.row)} disabled={rol == "Visitor" ? true : false || params.row.estado == 'ENCONTRADO' || userId != params.row.userId }> CERRAR </Button>
              );
        }, },

        {field: 'estado', headerName: 'ESTADO', width: 200, headerAlign:'center', align:'center'},

        { field: 'editar', headerName: 'EDITAR', width: 100, headerAlign:'center', align:'center', renderCell(params) {
            const BotonEditarPublicacion = async (row) =>  {
                setModalEditarPublicacion(true);
                setBusquedaSeleccionada(row);
                setIdBusqueda(row.id);
            };

            return (
              <Button sx={{ backgroundColor: '#f1965b', color: 'white'}} onClick={() => BotonEditarPublicacion(params.row)} disabled={rol == "Visitor" ? true : false || params.row.estado == 'ENCONTRADO' || userId != params.row.userId }> EDITAR </Button>
            );
        }, },

        {field: 'darDeBaja', headerName: 'DAR DE BAJA', width: 150, headerAlign:'center', align:'center', renderCell(params) {
            const BotonDarDeBaja = async (row) =>  {
                const busquedaEncontrada = busquedas.find((busqueda) => busqueda.id === row.id);

                BorrarPublicacion(busquedaEncontrada.id);
            };

            return (
              <Button sx={{ backgroundColor: '#f1965b', color: 'white'}} onClick={() => BotonDarDeBaja(params.row)} disabled={rol == "Visitor" ? true : false || userId != params.row.userId }> DAR DE BAJA </Button>
            );
        },},

        {field: 'userId',headerName: 'USER ID',width: 150, headerAlign:'center', align:'center'},
        
    ];

    const router = useRouter();
    const [rol, setRol] = React.useState<String>("");
    const { checkRole } = React.useContext(AuthContext);

    const [userId, setUserId] = React.useState();

    const [busquedas, setBusquedas] = React.useState([]);
    const [busquedasUsuario, setBusquedasUsuario] = React.useState([]);

    const [loadingPage, setLoadingPage] = React.useState<boolean>(true);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<AlertColor>();

    const [idBusqueda, setIdBusqueda] = React.useState(0);

    const [descripcion, setDescripcion] = React.useState("");
    const [contacto, setContacto] = React.useState("");
    const [selectedEstado, setSelectedEstado] = React.useState("");

    const [modalInfoContactoOpenBusqueda, setModalInfoContactoOpenBusqueda] = React.useState(false);
    const [busquedaSeleccionada, setBusquedaSeleccionada] = React.useState();

    const [modalEditarPublicacion, setModalEditarPublicacion] = React.useState(false);

    const [isPublicacionCerradaMap, setIsPublicacionCerradaMap] = React.useState({});

    const [camposCompletos, setCamposCompletos] = React.useState(false);

    const [isImageValid, setIsImageValid] = React.useState<boolean>(true);
    const [selectedImage, setSelectedImage] = React.useState<File>(null);

    function delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    };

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
        fetchPublicaciones();
        GetUserToken();
    }, []);
    
    const rows = busquedas ? busquedas.map(data => ({
        id: data.id,
        descripcion: data.description,
        buscado: data.isLost == true ? 'PERDIDO' : 'BUSCADO',
        contacto:data.contact,
        foto: data.image,
        estado: data.isClosed == false ? 'EN CURSO' : 'ENCONTRADO',
        userId: data.client.id

    })) : [];

    const rowsUsuario = busquedasUsuario ? busquedasUsuario.map(data => ({
        id: data.id,
        descripcion: data.description,
        buscado: data.isLost == true ? 'PERDIDO' : 'BUSCADO',
        contacto:data.contact,
        foto: data.image,
        estado: data.isClosed == false ? 'EN CURSO' : 'ENCONTRADO',
        userId: data.client.id
    })) : [];

    const fetchPublicaciones = async () => {
        try{
            const response = await axios.get('http://localhost:3000/ing/foundlost/getAllFoundLost');
            setBusquedas(response.data.body);
            const savedState = localStorage.getItem('isAdopcionCerradaMap');
                if (savedState) {
                    setIsPublicacionCerradaMap(JSON.parse(savedState));
                }
        }catch (error){
        }
    };

    const fetchPublicacionesUsuario = async () =>{
        const token: any = Cookies.get("token");
        if(!token){
            return null;
        }        
        try{
            const response = await axios.get('http://localhost:3000/ing/foundlost/getFoundLostOfClient/' + token);
            if(response.status == 204){
                setSnackbarOpen(true);
                setSnackbarMessage('Usted no realizó ninguna publicación.');
                setSnackbarSeverity("warning");
                setBusquedasUsuario([]);
            }else{
                setBusquedasUsuario(response.data.body);
            }
        }
        catch(error){
            console.log('Error');
            return null
        }
    };

    const AgregarPublicacion = async () => {
        const token = Cookies.get("token")
        var estado = true;
        if(selectedEstado == "Perdido"){
            estado = true;
        }else{
            estado = false;
        }
        const DatosPublicacion = {
            description: descripcion,
            contact: contacto,
            isLost: estado,
            image: selectedImage,
            token: token,
        }
        try {
            const response = await axios.post("http://localhost:3000/ing/foundlost/createFoundLost", DatosPublicacion);
            setSnackbarOpen(true);
            setSnackbarMessage('PUBLICACIÓN AGREGADA CON ÉXITO.');
            setSnackbarSeverity("success");
            await delay(2500);
            router.reload();
            fetchPublicaciones();
        } catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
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

    const BorrarPublicacion = async (busquedaId) => {
        const DatoRow = {
            foundLostId: busquedaId,
        }
        try{
            const response = await axios.delete("http://localhost:3000/ing/foundlost/deleteFoundLost", {data: DatoRow});
            setSnackbarOpen(true);
            setSnackbarMessage('PUBLICACIÓN ELIMINADA CON ÉXITO.');
            setSnackbarSeverity("success");
            await delay(2500);
            router.reload();
            fetchPublicaciones();
        }catch(error){
            setSnackbarOpen(true);
            setSnackbarMessage(error.response.data.message ? error.response.data.message : error.response.data.body.message ? error.response.data.body.message : "Ocurrio un error inesperado" );
            setSnackbarSeverity("error");
        }
    }


    const handleDescripcion = (event) => {
        setDescripcion(event.target.value);
    };

    const handleContacto = (event) => {
        setContacto(event.target.value);
    };

    const handleChangeEstado = (event) => {
        setSelectedEstado(event.target.value);

      };

    const handleButtonClick = () => {
        if (descripcion && contacto && selectedEstado) {
                setCamposCompletos(true);
                AgregarPublicacion();

        } else {
            setCamposCompletos(false);
            setSnackbarOpen(true);
            setSnackbarMessage('FALTA COMPLETAR ALGUN CAMPO');
            setSnackbarSeverity("error");
            return;
        }
    };

    const handleVerPublicacionesClick = (event) => {
        fetchPublicacionesUsuario();
    };

    const handleVerTodasPublicacionesClick = (event) => {
        setBusquedasUsuario([]);
    };

    const onChangeCerrarBusqueda = async (busquedaId, isClosed) => {
        const DatosCerrar = {
            foundLostId: busquedaId,
            isClosed: isClosed,
        }
        try{
            const res = await axios.put("http://localhost:3000/ing/foundlost/updateFoundLost", DatosCerrar);
            setSnackbarOpen(true);
            setSnackbarMessage('PUBLICACIÓN CERRADA');
            setSnackbarSeverity("success");

        }
        catch (error) {
            setSnackbarOpen(true);
            setSnackbarMessage("OCURRIO UN ERROR");
            setSnackbarSeverity("error");
        }
    };

    return(
        <> 
        <Grid mt={10} position={"absolute"}>
            {modalEditarPublicacion && (<ModalEditarBusqueda onClose={() => setModalEditarPublicacion(false)} idBusqueda={idBusqueda} busquedas={busquedas} fetchPublicaciones={fetchPublicaciones}/>)}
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
                <h3 hidden={rol == "Visitor" ? true : false}>ATENCIÓN: Antes de realizar una publicación recordar buscar en el listado. Puede ser que alguien lo haya hecho antes!</h3>
            </div>
        
        <Grid mt={2} ml={2} mr={2}>
        <Card hidden={rol == "Visitor" ? true : false}>
        <Box sx={{ width: '100%'}}>
            <Box sx={{ minWidth: 50, margin: 2 }}>
                <FormControl fullWidth>
                    <TextField id="Descripcion" label="Descripción" value={descripcion} onChange={handleDescripcion} />
                </FormControl>
            </Box>

            <FormControl fullWidth>
            <label id="SelectorDeEstado">Seleccione una opción</label>
                <Select id="Selector" label="Perdido o Encontrado" value={selectedEstado} onChange={handleChangeEstado}>
                    <MenuItem value="Perdido">Busco mi perro</MenuItem>
                    <MenuItem value="Encontrado">Encontré un perro perdido</MenuItem>
                </Select>
            </FormControl>

            <Box sx={{ minWidth: 50, margin: 2 }}>
                <FormControl fullWidth>
                    <TextField id="contacto" label="Contacto" value={contacto} onChange={handleContacto} />
                </FormControl>
            </Box>
        </Box>
        </Card>

        <Grid item xs={12} hidden={rol == "Visitor" ? true : false}>
            <Box sx={{ margin: 2, display: "flex", justifyContent: "center", alignItems: "center" }}>
                <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleButtonClick}>Agregar Publicación</Button>
            </Box>
        </Grid>

        <Grid item xs={12} hidden={rol == "Visitor" ? true : false}>
            <Box sx={{ display: "flex", justifyContent: "flex-end", margin: 2 }}>
                <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white', marginRight: '8px' }} onClick={handleVerPublicacionesClick}> Ver mis publicaciones</Button>
                <Button variant="contained" style={{ backgroundColor: '#f1965b', color: 'white' }} onClick={handleVerTodasPublicacionesClick}> Ver todas las publicaciones </Button>
            </Box>
        </Grid>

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