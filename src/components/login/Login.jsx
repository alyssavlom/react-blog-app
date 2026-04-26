import React, { useState } from 'react'
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router';

function Login() {
    const {login} = useAuth();
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        username: '',
        password: '',
    })
    const onSubmit = (e) => {
        e.preventDefault();
        login(userData.username);
        navigate('/');
    }
    return (
        <div className="login-div">
            <h3>Login</h3>
            <form className="login-box" onSubmit={onSubmit}>
                <input className="login-form"
                placeholder="Username"
                value={userData.username} 
                onChange={(e) => setUserData({...userData, username: e.target.value})} />

                <input className="login-form"
                placeholder="Password"
                type="password"
                value={userData.password} 
                onChange={(e) => setUserData({...userData, password: e.target.value})} />

                <button type="submit" className="login-button">Submit</button>
            </form>
        </div>
    )
}

export default Login