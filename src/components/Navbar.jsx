import React, { useContext } from 'react'
import { assets } from '../assets/assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import {useNavigate} from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {
    const {aToken,setAToken}=useContext(AdminContext)
    const {dToken ,setDToken} = useContext(DoctorContext)
    const navigate = useNavigate()

const logout =()=>{
    navigate('/')
aToken&&setAToken('')
aToken&&localStorage.removeItem('aToken')
dToken&&setDToken('')
dToken&&localStorage.removeItem('dToken')

}

  return (
    <div className='flex justify-between items-center px-4 py-2 sm:px-8 border-b border-gray-200 bg-white'>
        <div className='flex items-center gap-2 text-sm'>
            <img src={assets.admin_logo} className='w-30 sm:w-40 cursor-pointer'alt="" />
            <p className='border px-2.5 py-0.5 rounded-full border-gray-300'>{aToken?
            'Admin':'Doctor'}</p>
        </div>
        <button onClick={logout}
        className='bg-gradient-to-bl from-emerald-900 to-teal-400 text-sm text-white py-2 px-5 rounded-full'>Log Out</button>
    </div>
  )
}
export default Navbar