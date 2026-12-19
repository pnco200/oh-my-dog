import { Height, Padding } from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import { Box, Button, Grid, Typography, useMediaQuery, useTheme } from '@mui/material';
import Image from 'next/image';
import logo2 from '../public/Logo2-removebg-preview.png';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

interface HeaderProps {
	rol: String; //Tiene que ser "admin" o "user"
}

export const Header: React.FC<HeaderProps> = ({ rol }) => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const router = useRouter();
	const [name, setName] = useState<String>()
	const [isVisitor, setIsVisitor] = useState<boolean>()
	
	useEffect(() => {
        let token: any = Cookies.get('token');
		if(token){
			setName(Cookies.get('name'));
			setIsVisitor(false);
		}else{
			setIsVisitor(true)
			setName("Visitante");
		}
    }, [Cookies.get('token')])

	const closeSession = async () => {
 
		Cookies.remove('name');
		Cookies.remove('token');
        router.push("/auth/login")
    }
	return (
		<header style={{ backgroundColor: '#472c1b', padding: '1rem' }}>
			<Grid container alignItems="center" justifyContent={isMobile ? 'center' : 'space-between'}>
				<Grid item>
					<Typography variant={isMobile ? 'h4' : 'h2'} component="h1" style={{ color: '#32a5bc' }}>
						¡Oh my dog!
					</Typography>
					<Typography variant={isMobile ? 'h4' : 'h6'} component="h1" style={{ color: 'lightgrey' }}>
						Bienvenido, {name}
					</Typography>
				</Grid>
				{
					//ACCEDO A LAS COOKIES Y SI NO HAY DESHABILITO EL BOTON DE CERRAR SESION
					router.pathname == "/user/menu" || router.pathname == "/admin/menu" ? (
						<Grid>
						{
							isVisitor ? <Button
							variant="contained"
							color="primary"
							onClick={() => {
								router.push(`/auth/login`)
							}}
							style={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }}
						>
							Iniciar Sesion
						</Button>:

						<Grid sx={{left:"79%", position:"absolute"}}>
							<Button
								variant="contained"
								color="primary"
								onClick={() => {
									router.push("/auth/cuenta");
								}}
								style={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px', marginRight:'1.5rem'}}
							>
								Modificar Contraseña
							</Button>

							<Button
								variant="contained"
								color="primary"
								onClick={() => {closeSession()}}
								style={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }}
							>
								Cerrar Sesion
							</Button>
						</Grid>
						}
					</Grid>
					) : <Grid item>
					<Button
						variant="contained"
						color="primary"
						onClick={() => {
							router.push(`/${rol}/menu`)
						}}
						style={{ backgroundColor: '#f1965b', color: 'white', borderRadius: '4px' }}
					>
						Volver al Menu
					</Button>
				</Grid>


				}
				
			</Grid>
			<Grid item sx={{ position: 'absolute', left: '45.5%', top: '1%' }}>
				<Image src={logo2} alt="Image" width={159.2} height={100} />
			</Grid>
		</header>
	);
};
