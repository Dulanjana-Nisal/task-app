import axios from 'axios';
import api from './api.ts';

//user login api
export const userApiLogin = async (email: string | null, password: string | null, setErrMsg: (value: string | null) => void, navigate: (path: string) => void) => {
    try {
        const user = await api.post("http://localhost:5001/api/v1/user/login", { email, password })
        console.log(user)
        localStorage.setItem('token', user.data.token);
        setErrMsg(null)
        navigate('/dashboard')
    }
    catch (err) {
        if(axios.isAxiosError(err)){
            setErrMsg(err.response?.data?.message);
        }
        else{
            console.error("Unknown Error",  err);
        }
    }
}

//user register api
export const userApiRegister = async (name: string, email: string, password: string, setErrMsg: (value: string | null) => void, navigate: (path: string) => void) => {
    try {
        const user = await api.post("http://localhost:5001/api/v1/user/register", { name, email, password })
        console.log(user)
        setErrMsg(null)
        navigate('/login')
    }
    catch (err) {
        if(axios.isAxiosError(err)){
            console.log(err.response?.data?.message);
            setErrMsg(err.response?.data?.message);
        }
        else{
            console.error("Unknown Error", err);
        }
    }
};