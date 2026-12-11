import React from 'react';
import {useNavigate, Link } from 'react-router';

function Register  ()  {

    const navigate = useNavigate();
    const submitHandler = (e) => {
        e.preventDefault()
    }
    return(
        <main>
        <div className="form-container">

            <h1>Register</h1>

            <form onSubmit={submitHandler}>
                
              <div className="input-group">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" id="username" placeholer="Enter Username" />
            </div>

            <div className="input-group">
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholer="Enter Email" />
            </div>
            <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholer="Enter Password" />
            </div>
            <button className="button primary-button" >Submit</button>
            </form>

            <p>Already have an account?<Link to={"/login"}>Login</Link></p>
        </div>
       </main>
    )
}

export default Register