import { useState, useContext, useEffect } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Grid, TextField, Typography, Snackbar, Alert, AlertColor, useMediaQuery, Select, MenuItem } from '@mui/material';
import { useForm } from "react-hook-form";
import { validations } from '../../utils/index';
import { AuthContext } from '../../context';
import Cookies from 'js-cookie';
import jwt_decode from "jwt-decode";
import { LoadingButton } from '@mui/lab';
import UuidModal from '../../components/UuidModal';

type FormData = {
    email: string,
    password: string,
};

let mainDivStyles: object = {
    padding: 0,
    margin: 0,
    minHeight: '100vh', 
    background: 'url(../login-background.png)',
    backgroundSize: 'cover',
    mixBlendMode: 'multiply',
    paddingBottom: '2rem'
};

let logModalStyles: object = {
    width: '20rem',
    height: '35rem',
    background: '#FFFFFF',
    border: '1px solid #DFE2EF',
    borderRadius: '0.625rem',
    marginTop: '6rem',
    marginBottom: '2rem',
};

let titleStyles: object = {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: '2.375rem',
    fontStyle: 'bolder',
    lineHeight: '101%',
    paddingTop: '2rem',
    fontFamily: "Archivo",
};

let titleStylesMobile: object = {
    ...titleStyles,
    fontSize: '1.875rem'
};

let loginBtnStyle: object = {
    fontFamily: 'Archivo',
    width: '100%',
    height: '2.813rem',
    background: '#FF3F46',
    color: 'white',
    borderRadius: '0.375rem',
    marginTop: '1rem',
    outline: 'none',
    border: 'none',
    ':hover': {
        bgcolor: '#FF3F46',
        color: 'white',
    },
};

let signUpCont: object = {
    display: 'inline-flex',
    flexDirection: 'row',
    marginTop: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
};

let signUpButtonMobileStyle: object = {
    display: 'flex',
    justifyContent: 'flex-end'
};

export default function ChauPage() {
    const numero = 10;
   //const [userSeleccionado, setUserSeleccionado] = useState<string>();
   //const [arrayUsers, setArrayUsers] = useState<string[]>([]);

   //const getUsers = {

   //    if(array.length > 0){
   //        setArrayUsers(array);
   //        setUserSeleccionado(array[0])
   //    }else{
   //        Mensaje no hay usuarios
   //    }
   //}

    return (
        <>
        </>
    //    <Select
    //    id="12312"
    //    value={userSeleccionado}
    //    label="Age"
    //    onChange={e => setUserSeleccionado(e.target.value)}
    //  >
    //        {array.map(option => {
    //                  return (
    //                    <MenuItem key={option.job_id} value={option.job_id}>
    //                      {option.job_name}
    //                    </MenuItem>
    //                  )
    //        })}
    //  </Select>
    )
};