import React, { useEffect, useState } from 'react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { useDispatch, useSelector } from 'react-redux';
import { currentUser, register } from '../../Redux/Auth/Action';

const Signup = () => {
       const Alert = React.forwardRef(function Alert(props, ref) {
      return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
        });
        
    const [openSnackbar,setOpenSnackbar]=useState(false);
    const navigate=useNavigate();
    const [inputData,setInputData]=useState({full_name:"",email:"", password:""});
    const {auth}=useSelector(store=>store);
    const token=localStorage.getItem("token")

    const dispatch=useDispatch();

    const handleSubmit=(e)=>{
   e.preventDefault();
   console.log("handle submit", inputData);
   dispatch(register(inputData));
   setOpenSnackbar(true);
   };
  const handleChange=(e)=>{
    const{name,value}=e.target;
    setInputData((values)=>({...values,[name]:value}))
  };
  const handleSnackbarClose=()=>{
    setOpenSnackbar(false);
   };

  useEffect(() => {
  if(token) dispatch(currentUser(token));
}, [token, dispatch]);  // include dispatch

useEffect(() => {
  if(auth.reqUser?.full_name){
    navigate("/");
  }
}, [auth.reqUser, navigate]);  // include navigate

  return (
    <div>
  <div>
<div className='flex flex-col justify-center min-h-screen items-center'>
      <div className='w-[30%] p-10 shadow-md bg-white'>
       <form onSubmit={handleSubmit} className='space-y-5'>
       <div>
        <p className='mb-2'>User Name</p>
         <input placeholder='Enter username' 
         onChange={(e)=>handleChange(e)}
         value={inputData.full_name}
         name="full_name"
         type="text" 
         className='py-2 px-3  outline outline-green-600 w-full rounded-md border-1'/>
       </div>
        <div>
        <p className='mb-2'>Email</p>
         <input placeholder='Enter your Email' 
         onChange={(e)=>handleChange(e)}
         value={inputData.email}
         type="text" 
          name="email"
         className='py-2 outline outline-green-600 w-full rounded-md border'/>
       </div>
       <div>
        <p className='mb-2'>Password</p>
         <input placeholder='Enter your Password' 
         onChange={(e)=>handleChange(e)}
         value={inputData.password}
         type="text" 
          name="password"
         className='py-2 outline outline-green-600 w-full rounded-md border'/>
       </div>
       <div>
        <Button type="submit" className="w-full" variant="contained" padding=".5rem 0rem" color='success'>Sign Up</Button>
       </div>
       </form>

       <div className='flex space-x-3 items-center mt-5'>
         <p className=''>Already Have Account</p>
        <Button variant="text" onClick={() => navigate("/signin")}>sign in</Button>
       </div>
      </div>
     </div>

    <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleSnackbarClose}>
    <Alert
    onClose={handleSnackbarClose}
    severity="success"
    sx={{ width: '100%' }}>
    Your Account is Successfully Created!
  </Alert>
  </Snackbar>

    </div>
    </div>
  )
}

export default Signup