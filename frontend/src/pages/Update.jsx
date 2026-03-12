import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header2';
import '../css/signup.css'

const Update = () => {

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [phone,setPhone] = useState("");
    const [password,setPassword] = useState("");
    const [birth,setBirth] = useState("");
    const [message,setMessage] = useState("");

    const navigate = useNavigate();

    const updateData = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        const data = {};

        if(name) data.name = name;
        if(email) data.email = email;
        if(phone) data.phone = phone;
        if(password) data.password = password;
        if(birth) data.birth = birth;

        if(Object.keys(data).length === 0){
            setMessage("Update at least one field");
            return;
        }

        const res = await fetch("http://localhost:5000/update",{

            method:"PUT",

            headers:{
                "Content-Type":"application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(data)

        });

        const resData = await res.json();

        setMessage(resData.message);

        if(resData.success){
            navigate("/profile");
        }
    }

    return (
        <>
        <Header/>
            <div className='main'>
            <h2>Update Profile</h2>
        
        <div className='form-box'>
            <form onSubmit={updateData}>

                <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                />

                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                type="tel"
                placeholder="Phone"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                />

                <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />

                <input
                type="date"
                value={birth}
                onChange={(e)=>setBirth(e.target.value)}
                />

                <button type="submit">Update</button>

            </form>
            
            </div>

            <p>{message}</p>
            </div>

        </>
    )
}

export default Update;