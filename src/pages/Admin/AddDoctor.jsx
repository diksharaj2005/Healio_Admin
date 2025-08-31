import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets_admin/assets'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddDoctor = () => {

    const [docImg, setDocImg] = useState(false)
    const [docName, setDocName] = useState('')
    const [docEmail, setDocEmail] = useState('')
    const [docPassword, setDocPassword] = useState('')
    const [docExperience, setDocExperience] = useState('1 Year')
    const [docFees, setDocFees] = useState('')
    const [docAbout, setDocAbout] = useState('')
    const [docSpeciality, setDocSpeciality] = useState('General physician')
    const [docDegree, setDocDegree] = useState('')

    const [docAddress1, setDocAddress1] = useState('')
    const [docAddress2, setDocAddress2] = useState('')

    const { backendUrl, aToken } = useContext(AdminContext)

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (!docImg) {
                return toast.error('Image not selected')
            }

            const formdata = new FormData()

            formdata.append('image', docImg)
            formdata.append('name', docName)
            formdata.append('email', docEmail)
            formdata.append('password', docPassword)
            formdata.append('speciality', docSpeciality)
            formdata.append('fees', Number(docFees))
            formdata.append('experience', docExperience)
            formdata.append('degree', docDegree)
            formdata.append('about', docAbout)
            formdata.append('address', JSON.stringify({ line1: docAddress1, line2: docAddress2 }))


            // console log formdata
            formdata.forEach((value, key) => {
                console.log(`${key}:${value}`);

            })
            const { data } = await axios.post(backendUrl + '/api/admin/add-doctor', formdata, { headers: { aToken } })
            if (data.success) {
                toast.success(data.message)
                setDocImg(false)
                setDocName('')
                setDocEmail('')
                setDocPassword('')
                setDocFees('')
                setDocDegree('')
                setDocAbout('')
                setDocAddress1('')
                setDocAddress2('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            console.log(error);

        }

    }

    return (
        <form onSubmit={handleSubmit} className='m-5 w-full'>
            <p className='mb-3 text-lg font-medium text-emerald-900'>Add Doctor</p>
            <div className='bg-white px-8 py-8 border border-gray-200 rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
                <div className='flex items-center gap-4 mb-8 text-gray-700'>
                    <label htmlFor="doc-img">
                        <img src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" className='w-16 bg-gray-100 rounded-full cursor-pointer' />
                    </label>
                    <input onChange={(e) => setDocImg(e.target.files[0])}
                        type="file" id='doc-img' hidden />
                    <p>Upload doctor <br />picture</p>
                </div>



                <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                    <div className='w-full lg:flex-1 flex flex-col gap-4'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Doctor Name</p>
                            <input onChange={(e) => setDocName(e.target.value)}
                                value={docName}
                                type="text" placeholder='Name' required className='border border-gray-400 rounded-md px-1 py-1' />
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Doctor Email</p>
                            <input onChange={(e) => setDocEmail(e.target.value)}
                                value={docEmail}
                                type="email" placeholder='Email' required
                                className='border border-gray-400 rounded-md px-1 py-1' />
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Doctor Password</p>
                            <input onChange={(e) => setDocPassword(e.target.value)}
                                value={docPassword} type="password" placeholder='Password' required className='border border-gray-400 rounded-md px-1 py-1' />
                        </div>

                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Experience</p>
                            <select onChange={(e) => setDocExperience(e.target.value)}
                                value={docExperience}
                                name="" className='border border-gray-400 rounded-md px-1 py-1'>
                                <option value="1">1 Year</option>
                                <option value="2">2 Year</option>
                                <option value="3">3 Year</option>
                                <option value="4">4 Year</option>
                                <option value="5">5 Year</option>
                                <option value="6">6 Year</option>
                                <option value="7">7 Year</option>
                                <option value="8">8 Year</option>
                                <option value="9">9 Year</option>
                                <option value="10">10 Year</option>
                            </select>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Fees</p>
                            <input onChange={(e) => setDocFees(e.target.value)}
                                value={docFees} type="number" placeholder='fees' required className='border border-gray-400 rounded-md px-1 py-1' />
                        </div>


                    </div>


                    <div className='w-full lg:flex-1 flex flex-col'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Speciality</p>
                            <select onChange={(e) => setDocSpeciality(e.target.value)}
                                value={docSpeciality} name="" className='border border-gray-400 rounded-md px-1 py-1'>
                                <option value="General physician">General physician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Pediatricians">Pediatricians</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                            </select>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Education</p>
                            <input onChange={(e) => setDocDegree(e.target.value)}
                                value={docDegree} type="text" placeholder='Eduction' required className='border border-gray-400 rounded-md px-1 py-1' />
                        </div>

                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Address</p>
                            <input onChange={(e) => setDocAddress1(e.target.value)}
                                value={docAddress1} type="text" placeholder='address 1' required className='border border-gray-400 rounded-md px-1 py-1' />
                            <input type="text" onChange={(e) => setDocAddress2(e.target.value)}
                                value={docAddress2} placeholder='address 2' required className='border border-gray-400 rounded-md px-1 py-1' />

                        </div>
                    </div>
                </div>


                <div >
                    <p className='mt-4 mb-2'>About Doctor</p>
                    <textarea onChange={(e) => setDocAbout(e.target.value)}
                        value={docAbout} placeholder='write about doctor' roes={5} required className='w-full px-4 pt-2 border border-gray-200 rounded' />
                </div>

                <button type='submit' className='bg-gradient-to-r from-black to-green-300 text-white px-10 py-3 mt-4 rounded-full cursor-pointer'>Add Doctor</button>
            </div>

        </form>
    )
}

export default AddDoctor