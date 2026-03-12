import React from 'react';
import { Link } from 'react-router-dom';
import '../css/header.css'

const Header = () => {
    return (
        <>
            <div className='header'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/login">Log in</Link></li>
                <li><Link to="/signup">Sign up</Link></li>
            </div>   
        </>
    );
};

export default Header;