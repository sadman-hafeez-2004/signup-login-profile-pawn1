import React from 'react';
import {Routes, Route} from 'react-router-dom';

import Home from '../pages/Home';
import Signup from '../pages/Signup';
import Login from '../pages/Login';
import Profile from '../pages/Profile';
import Update from '../pages/Update';
import Updatepc from '../pages/Updatepc';

const AppRouter = () => {
    return (
        <>
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/signup' element={<Signup/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/update' element={<Update/>} />
            <Route path='/updateimage' element={<Updatepc/>} />
        </Routes>
            
        </>
    );
};

export default AppRouter;