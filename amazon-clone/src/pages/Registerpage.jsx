import { useState } from "react";
import amazonImage from "../assets/amc.img.png";
import { Link, Navigate, useNavigate } from "react-router-dom"

export default function Registerpage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate=useNavigate();
  const create = () => {
    if (!username || !password || !email) {
      alert("please type everything u fool ");
      return;
    }
    const newuser = {
      name: username,
      email: email,
      password: password,
    };
    
    localStorage.setItem("newuser",JSON.stringify(newuser));
    navigate('/');
  };
  return (
    <div className="main-box">
      <div className="amazon-logo">
        <img src={amazonImage} alt="Amazon logo" />
      </div>
      <div className="sub-box">
        <h3 className="user-name">username</h3>
        <input
          type="text"
          className="box-1"
          onChange={(e) => setUsername(e.target.value)}
        ></input>
      </div>
      <div>
        <h3 className="email-id">email</h3>
        <input
          type="text"
          className="box-1"
          onChange={(e) => setEmail(e.target.value)}
        ></input>
      </div>
      <div>
        <h3 className="pass-word">password</h3>
        <input
          type="text"
          className="box-1"
          onChange={(e) => setPassword(e.target.value)}
        ></input>
      </div>
      <button onClick={create} className="btn">
        Create your amazon account
      </button>
      <div>
        <p>Already have an account</p>
        <Link to="/">signin</Link>
      </div>
    </div>
  );
}
