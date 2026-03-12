import React,{useState, useEffect} from 'react';
import Header2 from '../components/Header2';
import '../css/profile.css'
import DefaultProfile from '../assets/images/default-profile.webp'
import DefaultCover from '../assets/images/default-cover.jpg'
import EditIcon from '../assets/icons/edit.png';
import BlackIcon from '../assets/icons/edit-icon-black.png'

const Profile = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [birth, setBirth] = useState("");
    const [cover, setCover] = useState(null);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const profileFetch = async () => {

            const token = localStorage.getItem('token');

            const res = await fetch('http://localhost:5000/profile', {
                method:'GET',
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });

            const resData = await res.json();

            console.log(resData.user);

            setName(resData.user.name);
            setEmail(resData.user.email);
            setPhone(resData.user.phone);
            setBirth(resData.user.birth);
            setCover(resData.user.cover.path);
            setProfile(resData.user.profile.path);

        }
        profileFetch();
    },[]);

    const logOut = () => {
        localStorage.removeItem('token');

        window.location.href = '/login'
    }

    return (
        <>
            <Header2/>

            <div className='main-box'>
                <div className='cover-box'>
                    <img src={cover ? `http://localhost:5000/${cover}` : DefaultCover} alt="cover" />

                    <div className='edit-button'>
                        <a href="/updateimage"><img src={BlackIcon} alt="" /></a>
                    </div>
                    
                </div>
                <div className='profile-box'>
                    <img src={profile ? `http://localhost:5000/${profile}` : DefaultProfile} alt="profile" />

                    <div className='edit-button'>
                        <a href="/updateimage"><img src={BlackIcon} alt="" /></a>
                    </div>
                </div>
            </div>
            <div className='text-box'>
                <div className='second-text-box'>
                <div className='text-line'>
                    <h2>{name}</h2>
                    <div className='edit'><a href="/update"><img src={EditIcon} alt="" /></a></div>
                </div>
                <div className='text-line'>
                    <h3>{email}</h3>
                    <div className='edit'><a href="/update"><img src={EditIcon} alt="" /></a></div>
                </div>
                <div className='text-line'>
                    <h3 >{phone}</h3>
                    <div className='edit'><a href="/update"><img src={EditIcon} alt="" /></a></div>
                </div>
                <div className='text-line'>
                    <h3>{birth ? new Date(birth).toLocaleDateString("er-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                    }) : "" }</h3>
                    <div className='edit'><a href="/update"><img src={EditIcon} alt="" /></a></div>
                </div>
                <button className='log-out' onClick={logOut}>Log out</button>
                </div>
            </div>
        </>
    );
};

export default Profile;