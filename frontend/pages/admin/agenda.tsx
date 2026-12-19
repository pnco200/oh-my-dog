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
import { Stack, TextField, AlertColor, Snackbar, Alert, Container, Grid, Typography } from "@mui/material";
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
import UuidModal from "../../components/UuidModal";



export default function AgendaPage() {

    const columnsConfirmed: GridColDef[] = [
        { field: 'fecha', headerName: 'FECHA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'dia', headerName: 'DÍA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'perro', headerName: 'PERRO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'turno', headerName: 'TURNO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'motivo', headerName: 'MOTIVO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'email', headerName: 'EMAIL', width: 250, headerAlign: 'center', align: 'center' },

        { field: 'descuento', headerName: 'DESCUENTO', width: 200, headerAlign: 'center', align: 'center' },

    ]
    const columnsRejected: GridColDef[] = [
        { field: 'fecha', headerName: 'FECHA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'dia', headerName: 'DÍA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'perro', headerName: 'PERRO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'turno', headerName: 'TURNO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'motivo', headerName: 'MOTIVO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'email', headerName: 'EMAIL', width: 250, headerAlign: 'center', align: 'center' },

        { field: 'message', headerName: 'MENSAJE', width: 200, headerAlign: 'center', align: 'center' },

    ]
    const columns: GridColDef[] = [
        { field: 'fecha', headerName: 'FECHA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'dia', headerName: 'DÍA', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'perro', headerName: 'PERRO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'turno', headerName: 'TURNO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'motivo', headerName: 'MOTIVO', width: 200, headerAlign: 'center', align: 'center' },

        { field: 'email', headerName: 'EMAIL', width: 250, headerAlign: 'center', align: 'center' },

        { field: 'descuento', headerName: 'DESCUENTO', width: 200, headerAlign: 'center', align: 'center' },

        {
            field: 'confirmar', headerName: 'CONFIRMAR', width: 200, headerAlign: 'center', align: 'center', renderCell: (param) => {
                return (
                    <LoadingButton sx={{
                        backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', ':hover': {
                            bgcolor: '#94ccdc',
                            color: 'white',
                        },
                    }} onClick={() => {
                        setTurnStatus(true)
                        setAppointmentId(param.row.id)
                        confirmAppointment(true, param.row.id, false)
                    }}>
                        Confirmar
                    </LoadingButton>
                );
            }
        },

        {
            field: 'rechazar', headerName: 'RECHAZAR', width: 200, headerAlign: 'center', align: 'center', renderCell: (param) => {
                return (
                    <LoadingButton sx={{
                        backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', ':hover': {
                            bgcolor: '#94ccdc',
                            color: 'white',
                        },
                    }} onClick={() => {
                        setTurnStatus(false)
                        setAppointmentId(param.row.id)
                        confirmAppointment(false, param.row.id, false)
                    }}>
                        Rechazar
                    </LoadingButton>
                );
            }
        },

    ];

    const router = useRouter();
    const { checkRole } = React.useContext(AuthContext);
    const [loadingPage, setLoadingPage] = React.useState<boolean>(true);

    const VolverAlMenu = () => {
        router.push('/user/menu');
    };

    const [rol, setRol] = React.useState<String>("");
    const [turnos, setTurnos] = React.useState([]);
    const [turnosConfirmados, setTurnosConfirmados] = React.useState([]);
    const [turnosRechazados, setTurnosRechazados] = React.useState([]);
    const [camposCompletos, setCamposCompletos] = React.useState(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string | null>(null);
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<AlertColor>();
    const [openUuidModal, setOpenUuidModal] = React.useState<boolean>(false);
    const [manualUuid, setManualUuid] = React.useState<boolean>(false);
    const [inputUuid, setInputUuid] = React.useState<string | string[]>();
    const [btnLoading, setBtnLoading] = React.useState<boolean>(false);
    const [appointmentId, setAppointmentId] = React.useState<number>();
    const [turnStatus, setTurnStatus] = React.useState<boolean>();
    const nombres = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"]
    React.useEffect(() => {
        if (manualUuid && inputUuid) {
            confirmAppointment(turnStatus, appointmentId, true);
        };
    }, [manualUuid]);

    const rows = turnos.map(data => ({
        id: data.id,
        fecha: new Date(data.date).toLocaleDateString("es-AR"),
        dia: nombres[new Date(data.date).getDay()],
        perro: data.dog.name,
        turno: data.isMorning ? 'TURNO MAÑANA' : 'TURNO TARDE',
        motivo: data.motive.name,
        email: data.user.email,
        descuento: data.discount ? `$${data.discount}` : "N/A"
    }));

    const rowsConfirmed = turnosConfirmados.map(data => ({
        id: data.id,
        fecha: new Date(data.date).toLocaleDateString("es-AR"),
        dia: nombres[new Date(data.date).getDay()],
        perro: data.dog.name,
        turno: data.isMorning ? 'TURNO MAÑANA' : 'TURNO TARDE',
        motivo: data.motive.name,
        email: data.user.email,
        descuento: data.discount ? `$${data.discount}` : "N/A"
    }));

    const rowsRejected = turnosRechazados.map(data => ({
        id: data.id,
        fecha: new Date(data.date).toLocaleDateString("es-AR"),
        dia: nombres[new Date(data.date).getDay()],
        perro: data.dog.name,
        turno: data.isMorning ? 'TURNO MAÑANA' : 'TURNO TARDE',
        motivo: data.motive.name,
        email: data.user.email,
        message: data.message
    }))

    React.useEffect(() => {
        (async () => {
            const res = await checkRole();
            if (!res) {
                router.push("/auth/login");
            } else if (!res.includes("Admin")) {
                router.push("/user/menu");
            }
            setLoadingPage(false);
        })()
        fetchTurnos();
        fetchTurnosConfirmados();
        fetchTurnosRechazados();
    }, [])

    const fetchTurnosRechazados = async () => {
        const token: any = Cookies.get("token")

        if (!token) {
            return null;
        }
        try {
            const response = await axios.get("http://localhost:3000/ing/appointment/getAppointmentsConfirmedRejected");
            if (response.data.status == 200) {
                setTurnosRechazados(response.data.body);
            } else {
                setTurnosRechazados([]);
            }
        }
        catch (error) {
            console.log('Error');
            return null;
        }
    };
    const fetchTurnos = async () => {
        const token: any = Cookies.get("token")

        if (!token) {
            return null;
        }
        try {
            const response = await axios.get("http://localhost:3000/ing/appointment/getAppointmentsNotConfirmed");
            if (response.data.status == 200) {
                setTurnos(response.data.body);
            } else {
                setTurnos([]);
            }
        }
        catch (error) {
            console.log('Error');
            return null;
        }
    };

    const fetchTurnosConfirmados = async () => {
        const token: any = Cookies.get("token")

        if (!token) {
            return null;
        }
        try {
            const response = await axios.get("http://localhost:3000/ing/appointment/getAppointmentsConfirmed");
            if (response.data.status == 200) {
                setTurnosConfirmados(response.data.body);
            } else {
                setTurnosConfirmados([]);
            }
        }
        catch (error) {
            console.log('Error');
            return null;
        }
    }

    const confirmAppointment = async (status, appId, vieneDeModal) => {
        setBtnLoading(true);

        if (status == false && !inputUuid) {
            setOpenUuidModal(true);
            return;
        };
        setOpenUuidModal(false);
        const responsePayload = await axios({
            method: "post",
            url: `http://localhost:3000/ing/appointment/confirmAppointment`,
            data: {
                appointmentId: vieneDeModal ? appointmentId : appId,
                confirmation: vieneDeModal ? turnStatus : status,
                message: inputUuid ? inputUuid : undefined,
            },
        });
        fetchTurnos();
        fetchTurnosConfirmados();
        fetchTurnosRechazados();
        setSnackbarMessage('Turno actualizado correctamente');
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setInputUuid(undefined);
        setManualUuid(false);
        setTurnStatus(undefined);
        setAppointmentId(undefined)
        setBtnLoading(false);
    }

    return (
        <>
            <UuidModal
                isOpen={openUuidModal}
                setInputUuid={setInputUuid}
                setManualUuid={setManualUuid}
                setIsOpen={setOpenUuidModal}
                setBtnLoading={setBtnLoading}
                loader={false}
                setLoader={setOpenUuidModal}
            />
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
                <Header rol={"admin"} />
            </div>
            <Grid>
                <Grid sx={{ width: '100%', borderRadius: "2%", borderColor: "black" }}>
                    <Typography variant="h5">TURNOS A CONFIRMAR EN LOS PROXIMOS 7 DIAS</Typography>
                    <Box sx={{ height: "23rem", width: '100%' }}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            disableRowSelectionOnClick
                            localeText={esESGrid}
                        />
                    </Box>
                </Grid>
                <Grid sx={{ width: '100%', borderRadius: "2%", borderColor: "black" }}>
                    <Typography variant="h5">TURNOS CONFIRMADOS EN LOS PROXIMOS 7 DIAS</Typography>
                    <Box sx={{ height: "23rem", width: '100%' }}>
                        <DataGrid
                            rows={rowsConfirmed}
                            columns={columnsConfirmed}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            disableRowSelectionOnClick
                            localeText={esESGrid}
                        />
                    </Box>
                </Grid>
                <Grid sx={{ width: '100%', borderRadius: "2%", borderColor: "black" }}>
                    <Typography variant="h5">HISTORIAL DE TURNOS RECHAZADOS</Typography>
                    <Box sx={{ height: "23rem", width: '100%' }}>
                        <DataGrid
                            rows={rowsRejected}
                            columns={columnsRejected}
                            initialState={{
                                pagination: {
                                    paginationModel: {
                                        pageSize: 5,
                                    },
                                },
                            }}
                            pageSizeOptions={[5]}
                            disableRowSelectionOnClick
                            localeText={esESGrid}
                        />
                    </Box>
                </Grid>
            </Grid>
        </>

    )
}


