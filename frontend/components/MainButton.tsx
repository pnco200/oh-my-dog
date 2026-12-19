import { Height } from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import { Box, Button, Grid, Typography, useMediaQuery, useTheme} from '@mui/material';
import Image from 'next/image';
import logo2 from '../public/Logo2-removebg-preview.png';

interface ButtonProps {
	text: string;
	isLoading: boolean;
	onClickButton?:() => void | null;
	disabled?: boolean;
  }
  
  export const MainButton: React.FC<ButtonProps> = ({ text, isLoading,onClickButton, disabled}) => {
	const theme = useTheme();  
	return (
	  <LoadingButton
		sx={{
		  background: '#472c1b',
		  '&:hover': {
			background: '#94ccdc',
		  },
		  width:'20rem',
		  height:'13rem',
		  fontSize:'1.1rem'
		}}
		loading={isLoading}
		onClick={() =>{
			onClickButton ? onClickButton() :  null
		}}
		disabled={disabled}
	  >
		{text}
	  </LoadingButton>
	);
};