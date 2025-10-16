import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { useState, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {
  const ref = useRef()
  const [form, setform] = useState({
    url: "",
    username: "",
    password: ""
  })
  const [Errors, setErrors] = useState({})

  const validateForm = () => {
  const newErrors = {};

  if (!form.url.trim()) newErrors.url = "URL is required";
  if (!form.username.trim()) newErrors.username = "Username is required";
  if (!form.password.trim()) newErrors.password = "Password is required";

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const copyText = (text) => {
    return () => { 
      toast('Copied!', {
position: "bottom-center",
autoClose: 1500,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
className: "!min-h-0 !p-2 !text-sm !w-fit"
});
      navigator.clipboard.writeText(text);
    } }
  const [existingPass, setexistingPass] = useState([])
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    if (passwords) {
      setexistingPass(JSON.parse(passwords));
    }
  }, [])

  const handelChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }
  const showPassword = () => {
    const passwordField = document.querySelector('input[name="password"]');
    if (passwordField.type === "password") {
      passwordField.type = "text";
      ref.current.src = "icons/eye.png";
    } else {
      passwordField.type = "password";
      ref.current.src = "icons/hide.png";
    }
  }

  const savePassword = () => {
    if(!validateForm()) return;
    setexistingPass([...existingPass, {...form, id: uuidv4() }]);
    localStorage.setItem("passwords", JSON.stringify([...existingPass, {...form, id: uuidv4() }]));
    setform({
      url: "",
      username: "",
      password: ""
    })
     toast('Saved!', {
position: "bottom-center",
autoClose: 3000,
hideProgressBar: true,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
className: "!min-h-0 !p-2 !text-sm !w-fit"
});
  }

  const handelEdit=(id)=>{
    let t = existingPass.filter((p)=> p.id === id)
    setform({url: t[0].url, username: t[0].username, password: t[0].password})
    setexistingPass(existingPass.filter((p)=> p.id !== id))
  }

  const handelDelete=(id)=>{
    let c = confirm("Are you sure you want to delete this password?");
    if(!c) return;
    let t = existingPass.filter((p)=> p.id !== id)
    setexistingPass(t)
    localStorage.setItem("passwords", JSON.stringify(t));
  }
  return (
    <div className='min-h-[calc(100vh-8rem)]'>
        <ToastContainer
position="bottom-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
      <div className="absolute inset-0 z-[-2] w-full min-h-screen bg-green-100 
     bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]">
      </div>
      <div className="flex w-[60%] mx-auto items-center flex-col"><span className='mt-7'><span className=' text-green-500 text-2xl'>&lt;</span>
        <span className='font-bold text-2xl'>Pass</span>
        <span className='text-green-500 font-bold text-2xl'>OP/&gt;</span>
      </span>
        <span className='mb-4'>Your Own Password Manager</span></div>
      <div className="w-[60%] mx-auto  ">
        <div className='text-white flex flex-col'>
          <div>
          <input className={`rounded-full bg-white border text-black p-1  pl-2 w-full }${
        Errors.url ? " border-2 border-red-500 placeholder-red-500" : "border-green-400"
      }`} type="text" name='url' id='' value={form.url} onChange={handelChange} placeholder= {Errors.url ? Errors.url : "Enter Website URL"} />
          </div>
          <div className="flex md:flex-row flex-col gap-5 mt-7">
            <input className={`rounded-full border  bg-white w-full md:w-[80%] pl-2 p-1 text-black ${
        Errors.username ? " border-2 border-red-500 placeholder-red-500" : "border-green-400"}`} type="text" name='username' placeholder={Errors.username ? Errors.username : "Enter username"} onChange={handelChange} value={form.username} />
            <div className='relative'>
              <input className={`rounded-full bg-white border w-full text-black pl-2 p-1 ${ Errors.password ? " border-2 border-red-500 placeholder-red-500" : "border-green-400"}`} type="password" name='password' onChange={handelChange} placeholder={Errors.password ? Errors.password : "Enter Password"} value={form.password} />
              <span >
                <img onClick={showPassword} ref={ref} width={20} src="icons/hide.png" alt="eye" className=' absolute right-2 bottom-1.5' />
              </span>
            </div>
          </div>
        </div>
        <div onClick={savePassword}
          className="password w-[100px] rounded-full mx-auto flex items-center justify-center bg-green-300 mt-6 
             cursor-pointer transition-all duration-300 hover:bg-green-500 hover:scale-105 hover:shadow-lg"
        >
          <span >
            <lord-icon
              src="https://cdn.lordicon.com/fikcyfpp.json"
              trigger="hover"
            ></lord-icon>
          </span>
          <span className="font-medium">Save</span>
        </div>
        <div className="passwords">
          <h2 className='text-2xl font-bold mb-3'>Your Passwords</h2>
          {existingPass.length === 0 && <h2>No Passwords to show</h2>}
          {existingPass.length != 0 && <div className=" md:w-full w-[60vw] overflow-x-scroll ">
            <table className=" min-w-[700px] md:min-w-full table-auto">
              <thead className="bg-green-700 text-white sticky  top-0 z-20">
                <tr>
                  <th>Site</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="bg-green-100">
                {existingPass.map((e, i) => (
                  <tr key={i} className="border-b border-green-300">
                    <td className="text-center w-32">
                      <div className="flex items-center justify-center gap-1">
                        <span>{e.url}</span>
                        <div className=' group relative cursor-pointer' onClick={copyText(e.url)}>

                          <lord-icon
                            src="https://cdn.lordicon.com/tsrgicte.json"
                            trigger="hover"
                            stroke="bold"
                            style={{ width: "15px", height: "15px", }}>
                          </lord-icon>
                          <span
                            className="absolute top-[-20px] left-[-15px] text-xs bg-white text-black rounded-full px-2 py-0.5 
                   opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 
                   transition-all duration-300 shadow-lg z-30"
                          >
                            Copy
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="text-center w-32">
                      <div className="flex items-center justify-center gap-1">
                        <span>{e.username}</span>
                        <div className='relative group cursor-pointer' onClick={copyText(e.username)}>

                          <lord-icon
                            src="https://cdn.lordicon.com/tsrgicte.json"
                            trigger="hover"
                            stroke="bold"
                            style={{ width: "15px", height: "15px" }}>
                          </lord-icon>
                          <span
                            className="absolute top-[-20px] left-[-15px] text-xs bg-white text-black rounded-full px-2 py-0.5 
                   opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 
                   transition-all duration-300 shadow-lg z-30"
                          >
                            Copy
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="text-center w-32">
                      <div className="flex items-center justify-center gap-1">
                        <span>{"*".repeat(e.password.length)
                          }</span>
                        <div className=' relative group cursor-pointer' onClick={copyText(e.password)}>

                          <lord-icon
                            src="https://cdn.lordicon.com/tsrgicte.json"
                            trigger="hover"
                            stroke="bold"
                            style={{ width: "15px", height: "15px" }}>
                          </lord-icon>
                          <span
                            className="absolute top-[-20px] left-[-15px] text-xs bg-white text-black rounded-full px-2 py-0.5 
                   opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 
                   transition-all duration-300 shadow-lg z-30"
                          >
                            Copy
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="text-center w-2"><div className="flex items-center justify-center gap-1 ">
                      <div className='cursor-pointer group relative' onClick={()=> handelEdit(e.id)}>
                        <lord-icon
                          src="https://cdn.lordicon.com/fikcyfpp.json"
                          trigger="hover"
                          stroke="bold"

                          style={{ width: "15px", height: "15px" }}>
                        </lord-icon>
                        <span
                          className="absolute top-[-20px] left-[-10px] text-xs bg-white text-black rounded-full px-2 py-0.5 
                   opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 
                   transition-all duration-300 shadow-lg z-30"
                        >
                          Edit
                        </span>
                      </div>
                      <div className='group relative cursor-pointer' onClick={()=> handelDelete(e.id)}>

                        <lord-icon
                          src="https://cdn.lordicon.com/jzinekkv.json"
                          trigger="hover"
                          stroke="bold"
                          style={{ width: "15px", height: "15px" }}>
                        </lord-icon>
                        <span
                          className="absolute top-[-20px] left-[-20px] text-xs bg-white text-black rounded-full px-2 py-0.5 
                   opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 
                   transition-all duration-300 shadow-lg z-30"
                        >
                          Delete
                        </span>
                      </div>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Manager
