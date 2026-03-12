import React,{useState} from 'react';
import '../css/signup.css';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const Signup = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [birth, setBirth] = useState("");
    const [password, setPassword] = useState("");
    const [profile, setProfile] = useState(null);
    const [agree, setAgree] = useState(false);
    const [mess, setMess] = useState("");

    const submitData = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('birth', birth);
        formData.append('password', password);
        formData.append('profile', profile);
        formData.append('agree', agree);

        const res = await fetch('http://localhost:5000/registration',  {
            method:'POST',
            body:formData
        });

        const resData = await res.json();

        setMess(resData.message);

        if(resData.success){
            window.location.href = '/login'
        }

    }

    return (
        <>
            <Header/>
            <h3>{mess}</h3>
            <div className='main'>
                <h3>Sign up here :</h3>
                <div className='form-box'>
                    <form action="" onSubmit={submitData}>
                        <input type="text" 
                        placeholder='Enter your name'
                        value={name}
                        onChange={e => setName(e.target.value)}
                        />

                        <input type="email" 
                        placeholder='Enter your email'
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        />

                        <input type="tel" 
                        placeholder='Enter your phone'
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        />

                        <input type="password" 
                        placeholder='Enter a password'
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        />

                        <input type="date" 
                        value={birth}
                        onChange={e => setBirth(e.target.value)}
                        />

                        <label className='profile'>
                            <p>📄</p>
                            <p>upload your profile</p>
                            <input type="file" 
                            onChange={e => setProfile(e.target.files[0])}
                            />
                        </label>
                        
                        <div className='agree'>
                            <input type="checkbox"
                            name='agree'
                            onChange={e => setAgree(e.target.checked)} 
                            /> <p>Do you agree with all terms ?</p>
                        </div>
                        

                        <button type='submit'>Sign up</button>

                        <p>Already have an account? <Link to="/login">Log in</Link></p>

                        
                    </form>

                </div>
            </div>
        </>
    );
};

export default Signup;