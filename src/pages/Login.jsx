import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../context/DoctorContext'

const Login = () => {
    const [state, setState] = useState('Admin')

    const { setAToken, backendUrl } = useContext(AdminContext)
    const {setDToken}  = useContext(DoctorContext)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (event) => {
        event.preventDefault()
        try {
            if (state === 'Admin') {
                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
                if (data.success) {
                    console.log(data.token);
                    localStorage.setItem('aToken',data.token)
                    setAToken(data.token);
                    

                }
                            else {
                toast.error(data.message)

            }
            }else{

const { data } = await axios.post(backendUrl + '/api/doctor/login-doctor', { email, password })
                if (data.success) {
                    console.log(data.token);
                    localStorage.setItem('dToken',data.token)
                    setDToken(data.token);
                    

                }
                            else {
                toast.error(data.message)
                            }
                        }


        } catch (error) {

        }
    }


    return (
        <form onSubmit={onSubmitHandler}
            className='flex min-h-[80vh] items-center'>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-gray-800 text-sm shadow-lg'>
                <p className='text-2xl font-semibold m-auto'> <span
                    className='bg-gradient-to-l from-teal-500 to-black bg-clip-text text-transparent'>{state}</span> Login</p>

                <div className='w-full'>
                    <p >Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email}
                        type="email" required className='border border-[#949191] rounded w-full p-2 mt-1' />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password}
                        type="password" required className='border border-[#949191] rounded w-full p-2 mt-1' />
                </div>
                <button className='bg-gradient-to-tr from-teal-500 via-black to-emerald-400 text-white w-full rounded-full py-2 text-sm'>
                    Login
                </button>

                {
                    state === 'Admin' ?
                        <p>Doctor Login? <span onClick={() => setState("Doctor")} className='text-green-600 cursor-pointer underline'>Click here</span></p> :
                        <p>Admin Login? <span onClick={() => setState("Admin")} className='text-green-600 cursor-pointer underline'>Click here</span></p>

                }
            </div>
        </form>
    )
}

export default Login