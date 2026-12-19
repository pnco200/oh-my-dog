import { useState, useContext, useEffect } from 'react';
import { useRouter } from 'next/router';
import Loader from '../../components/Loader';

export default function AuthIndex() {

    const router = useRouter();
    const [loadingPage, setLoadingPage] = useState<boolean>(true);

    useEffect(() => {
        router.push('/auth/login')
    }, []);
        
    return (
        <>
            <Loader open={loadingPage}></Loader>
        </>
    )
};