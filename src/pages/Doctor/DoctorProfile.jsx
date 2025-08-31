import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorProfile = () => {
    const { setProfileData, profileData, getProfileData, dToken,backendUrl } = useContext(DoctorContext)
    const { currency } = useContext(AppContext)
    const [isEdit, setIsEdit] = useState(false)

    const updateProfile= async()=>{
        try {
            const updateData = {
                address:profileData.address,
                fees:profileData.fees,
                available:profileData.available
            }

            const {data}= await axios.post(backendUrl+'/api/doctor/update-profile',updateData,{headers:{dtoken:dToken}})

            if(data.success){
                toast.success(data.message)
                setIsEdit(false)
                getProfileData()
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    useEffect(() => {
        if (dToken) {
            getProfileData()
        }
    }, [dToken])

    return profileData && (
        <div className='m-5 w-full'>
            <div className='flex flex-col gap-4 m-5'>
                <img src={profileData.image} alt="" className='bg-green-600/80 w-full sm:max-w-64 rounded-lg ' />
                <div className='flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white'>
                    <p className='flex items-center gap-2 text-3xl dont-medium text-gray-700'>{profileData.name}</p>
                    <div className='flex items-center gap-2 mt-1 text-gray-500'>
                        <p>{profileData.degree} - {profileData.speciality}</p>
                        <button className='py-0.5 px-2 border text-xs rounded-full'>{profileData.experience} years</button>
                    </div>


                    <div>
                        <p className='flex items-center font-bold gap-1 text-lg text-neutral-800 mt-3'>
                            About:
                        </p>
                        <p className='text-sm text-gray-600 max-w-[700px] mt-1'>
                            {profileData.about}
                        </p>

                    </div>



                    <p className='text-gray-900 font-medium mt-4'>Appointment Fee: <span className='text-gray-700'> {currency} {isEdit ? <input className='border rounded-md px-2'
                        value={profileData.fees}
                        onChange={(e) => setProfileData(prev => ({
                            ...prev, fees: e.target.value
                        }))} type='number' /> : profileData.fees}</span></p>

                    <div className='flex gap-2 py-2'>
                        <p>Address:</p>
                        <p className='text-sm'>{isEdit ? <input className='border rounded-md px-2'
                            value={profileData.address.line1}
                            onChange={(e) => setProfileData(prev => ({
                                ...prev, address: { ...prev.address, line1: e.target.value }
                            }))} type='text' /> :
                            profileData.address.line1} <br />

                            {isEdit ? <input className='border rounded-md px-2'
                                value={profileData.address.line2}
                                onChange={(e) => setProfileData(prev => ({
                                    ...prev, address: { ...prev.address, line2: e.target.value }
                                }))} type='text' /> :
                                profileData.address.line2}</p>
                    </div>

                    <div className='flex gap-1 pt-2'>
                        <input onChange={() => isEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))}

                            checked={profileData.available} type="checkbox" />
                        <label htmlFor="">Available</label>
                    </div>

                    {isEdit ?
                        <button onClick={updateProfile}
                            className='px-4 py-1 border border-green-700 text-sm rounded-full mt-5 hover:bg-green-600 hover:text-white transition-all'>Save</button> :

                        <button onClick={() => setIsEdit(true)}
                            className='px-4 py-1 border border-green-700 text-sm rounded-full mt-5 hover:bg-green-600 hover:text-white transition-all'>Edit</button>
                    }

                </div>
            </div>
        </div>
    )
}

export default DoctorProfile