import React from 'react';
import '../auth.form.scss';
import { useNavigate, Link } from 'react-router';

function Login () {
    const navigate = useNavigate();
    const submitHandler = (e) => {
        e.preventDefault()
    }
   
    return(
       <main>
        <div className="form-container">

            <h1>Login</h1>

            <form onSubmit={submitHandler}>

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

            <p>Don't have an account? <Link to={"/register"}>Register</Link></p>
        </div>
       </main>
    )
}

export default Login