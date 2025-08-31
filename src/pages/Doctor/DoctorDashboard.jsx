import React from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { useContext } from 'react'

import { assets } from '../../assets/assets_admin/assets'
import { AppContext } from '../../context/AppContext'


const DoctorDashboard = () => {
    const {dashData,setDashData,getDashData,dToken,cancelAppointment,completeAppointment}=useContext(DoctorContext)
      const {slotDateFormate,currency}= useContext(AppContext)

    useEffect(() => {
     if(dToken){
        getDashData()
     }
    }, [dToken])
    
  return  dashData && (
    <div className='m-5 w-full'>
        <div className='flex flex-wrap gap-3'>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-200 cursor-pointer hover:scale-105 transition-all '>
          <img src={assets.earning_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{currency} {dashData.earnings}</p>
            <p className='text-gray-400'>Earnings</p>
          </div>
        </div>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-200 cursor-pointer hover:scale-105 transition-all '>
          <img src={assets.appointments_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.appointments}</p>
            <p className='text-gray-400'>Appointments</p>
          </div>
        </div>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-200 cursor-pointer hover:scale-105 transition-all ' >
          <img src={assets.patients_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.patients}</p>
            <p className='text-gray-400'>Patients</p>
          </div>
        </div>
      </div>

      <div className='bg-white'>
        <div className='flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t border-2 border-green-300'>
          <img src={assets.list_icon} alt="" />
          <p className='font-semibold'>Latest Bookings</p>
        </div>

        <div className='pt-4 border-2 border-t-0 border-green-200 '>
          {dashData.latestAppointments.map((item, index) => (
            <div key={index} className='flex items-center px-6 py-3 gap-3 hover:bg-gray-200'>
              <img src={item.userData.image} alt="" className='rounded-full w-10'/>
              <div className='flex-1 text-sm'>
                <p className='text-gray-800 font-medium'>{item.userData.name}</p>
                <p className='text-gray-500'>{slotDateFormate(item.slotDate)}</p>
              </div>
 {
                                item.cancelled ?
                                    <p className='text-red-400 text-xs font-medium'>Cancelled</p> : item.
                                        isCompleted
                                        ?
                                        <p className='text-green-600 text-xs font-medium'>Completed</p> :
                                        <div className='flex'>
                                            <img src={assets.cancel_icon} alt="" className='w-10 cursor-pointer' onClick={() => cancelAppointment(item._id)} />
                                            <img src={assets.tick_icon} alt="" className='w-10 cursor-pointer' onClick={() => completeAppointment(item._id)} />
                                        </div>
                            }

            </div>
          ))}
        </div>
      </div>


    </div>
  )
}

export default DoctorDashboard