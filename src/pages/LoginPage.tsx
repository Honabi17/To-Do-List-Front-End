import { useState } from "react";
import {useNavigate} from "react-router-dom"
import Modal from "./Modal";
import '../css/LoginPage.css'


export default function LoginPage(){
     const [form , setForm] = useState ({
        username : "",
        password : "1234",
     })

     const [showModal , setShowModal] = useState(false);

     const navigate = useNavigate();

     const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
     }

     function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        if(!form.username.trim()){
            alert("The username is required!")
            return;
        }
        
        if(!form.password.trim()){
            alert("The standart password is '1234'")
            return;
        }
        
        setShowModal(true);

        setTimeout(() => {
            setShowModal(false);
            navigate("/Dashboard");
        }, 1000);

        
     }

     

     function handleReset(){
        setForm({
            username :"",
            password :"1234",
        })
     }


     return(
        <form onSubmit={handleSubmit} onReset={handleReset}>
            <div className="login-fields">
                <div className="login-field">
                   <label>Username:</label> 
                    <input
                        name="username"
                        type="text"
                        value={form.username}
                        onChange={handleChange}
                    />
                </div>

                <div className="login-field">
                    <label>Password:</label>
                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        readOnly
        
                    />
                </div>
            </div>
            <div className="btn">
                <button type="submit" className="submit">Enter</button>
                <button type="reset" className="reset">Clear</button>
            </div>

            <Modal message = "Login Successful!" visible = {showModal}/>
        </form>
     )
}


