import React from 'react';
import '../css/signup.css'
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mess, setMess] = useState("");
    
    const logData = async (e) => {
        e.preventDefault();

        const res = await fetch('http://localhost:5000/login', {
            method:'POST',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email, password})
        });

        const resData = await res.json();

        if(!resData.success){
            setMess(resData.message);
            return;
        };

        localStorage.setItem('token', resData.token);
        window.location.href = '/profile'

    }

    return (
        <>
            <Header/>
            <h4>{mess}</h4>
            <div className='main'>
                <div className='form-box'>
                    <form action="" onSubmit={logData}>
                        <input type="email" 
                        placeholder='Enter your email'
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        />

                        <input type="password" 
                        placeholder='Enter your password'
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        />

                        <button type='submit'>Log in</button>

                        <p>I have no any account ? <Link to='/signup'>Create new</Link></p>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Login;