import Navbar from "../shared/Navbar"
import { Link } from "react-router-dom";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {RadioGroup } from "../ui/radio-group"
import { Button } from "@base-ui/react";
import { useState } from "react";
import { USER_API_END_POINT } from "../../utils/constant";
function Signup(){

const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: ""
});

const changeEventHandler = (e)=>{
    setInput({...input, [e.target.name]: e.target.value});
};


const changeFileHandler = (e)=>{
setInput({...input, file:e.target.files[0]})
}

const submitHandler = async(e)=>{
e.preventDefault();
const formData = new FormData();
formData.append("fullname", input.fullname)
formData.append("password", input.password)
formData.append("email", input.email)
formData.append("phoneNumber", input.phoneNumber)
formData.append("role", input.role)
if(input.file){
    formData.append("file", input.file)
}
try{
const res = await axios.post(`${USER_API_END_POINT}/register`, formData.  )
}catch(error){

}


}

    return(
        <>
        <Navbar/>
<div className="flex items-center max-w-7xl mx-auto justify-center"> 
<form onSubmit={submitHandler} className="w-1/2 border border-gray-200 rouded-md p-4 my-`10">
<h1 className="font-bold text-xl mb-5">Sign Up </h1>
<div className="my-2">
    <Label>Full Name:</Label>
    <Input
    type="text"
    placeholder="Amrita kumari"
    value={input.fullname}
    name="fullname"
    onChange={changeEventHandler}
    />
</div>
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
<div className="my-2">
    <Label>Phone Number:</Label>
    <Input
    type="tel"
    placeholder="91+ 1234567890"
      value={input.phoneNumber}
    name="phoneNumber"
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

<div className="flex items-center gap-2">
<Label>profile</Label>
<Input
accept="image/*"
type="file"
className="cursor-pointer"
onChange={changeFileHandler}
/>

</div>




</div>
<Button type="submit" className="w-full my-4 bg-black text-white"> Signup</Button>
<span className="text-sm">Already have an account? <Link to="/login" className="text-blue-600"> Login  </Link> </span>
</form>
</div>
        </>
    )
}
export default Signup
