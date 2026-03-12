import React,{useState} from 'react';
import {Link} from 'react-router-dom'
import Header from '../components/Header2';
import '../css/signup.css';

const Updatepc = () => {

    const [cover, setCover] = useState(null);
    const [profile, setProfile] = useState(null);

    const token = localStorage.getItem('token');

    const formData = new FormData();

    formData.append('cover', cover);
    formData.append('profile', profile);

    const upload = async (e) => {
        e.preventDefault();

        const res = await fetch('http://localhost:5000/updateimage', {
            method:'PUT',
            headers:{
                Authorization:`Bearer ${token}`,
            },
            body:formData
        });

        const resData = await res.json();

        if(resData.success){
            window.location.href = '/profile';
        }

        console.log(formData.get("cover"));
        console.log(formData.get('profile'));
    }

    return (
        <>
            <Header/>

            <div className='main'>
                <div className='form-box'>
                    <form action="" onSubmit={upload}>

                    Cover : <br />
                    <input type="file" 
                    onChange={e => setCover(e.target.files[0])}
                    /><br />

                    Profile : <br />
                    <input type="file" 
                    onChange={e => setProfile(e.target.files[0])}
                    />

                    <button type='submit'>Update</button>
                    <Link to='/profile'><button>Back to Profile</button></Link>

                    </form>
                </div>

            </div>
        </>
    );
};

export default Updatepc;