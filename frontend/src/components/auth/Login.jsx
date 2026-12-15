import Navbar from "../shared/Navbar"
import { Link } from "react-router-dom";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {RadioGroup,RadioGroupItem } from "../ui/radio-group"
import { Button } from "@base-ui/react";
import { useState } from "react";



function Login(){

const [input, setInput] = useState({
   
    email: "",
    password: "",
    role: "",
    
});

const changeEventHandler = (e)=>{
    setInput({...input, [e.target.name]: e.target.value});
};


const SubmitHandler = async(e)=>{
    e.preventDefault();
    console.log(input);
}


    return(
        <>
        <Navbar/>
<div className="flex items-center max-w-7xl mx-auto justify-center"> 
<form onSubmit={SubmitHandler} className="w-1/2 border border-gray-200 rouded-md p-4 my-`10">
<h1 className="font-bold text-xl mb-5">Login </h1>

<div className="my-2">
    <Label>Email:</Label>
     <Input
    type="email"
    placeholder="amrita@gmail.com"
    value={input.email}
    name="email"
    onChange={changeEventHandler}
    />
</div>
<div className="my-2">
    <Label>Password:</Label>
      <Input
    type="password"
    placeholder="enter password"
    value={input.password}
    name="password"
    onChange={changeEventHandler}
    />
</div>

<div className="flex  items-center justify-between">
    <RadioGroup className="flex items-center gap-4 my-5">
  <div className="flex items-center gap-3 ">
     <Input
    type="radio"
    name="role"
    value="student"
    className="cursor-pointer"
    checked={input.role === "student"}
    onChange={changeEventHandler}

    />

    <Label htmlFor="r1">Student</Label>
  </div>
  <div className="flex items-center gap-3">
 <Input
    type="radio"
    name="role"
    value="recuiter"
    className="cursor-pointer"
      checked={input.role === "recuiter"}
    onChange={changeEventHandler}
    />
    <Label htmlFor="r2">Recuiter</Label>
  </div>
</RadioGroup>






</div>
<Button type="submit" className="w-full my-4 bg-black text-white"> Login</Button>
<span className="text-sm">Don't have an account? <Link to="/signup" className="text-blue-600"> Signup  </Link> </span>
</form>
</div>
        </>
    )
}
export default Login


