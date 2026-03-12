import React from 'react';
import { Link } from 'react-router-dom';
import '../css/header.css'

const Header = () => {
    return (
        <>
            <div className='header'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/profile">Profile</Link></li>
            </div>   
        </>
    );
};

export default Header;