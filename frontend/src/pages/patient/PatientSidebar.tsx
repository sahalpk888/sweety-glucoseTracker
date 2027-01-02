import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router'

const PatientSidebar = () => {

     const [loading, setLoading] = useState(false);

    const items=[
        {name:"Add",path:"/patient/add"},
        {name:"View",path:"/patient/view"},
        {name:"Report",path:"/patient"},
    ]
  return (
    <div className=' flex min-h-screen'>

        <div className='w-64  bg-slate-900 flex flex-col'>

                    


                <div className='mt-20'>
                    {
                            items.map((pro,idx)=>(
                                  <NavLink key={idx}  to={pro.path} end={pro.path==='/patient'} className={({isActive})=>`flex text-white items-center py-3 px-4 gap-3 ${isActive?"border-r-4 bg-green-700 border-blue-400":"hover:bg-green-400 border-white"}`}>
                                                    <p>{pro.name}</p>
                                </NavLink>

                            ))
                        }
                </div>


                <div className='mx-auto mt-50  '>
                    <button  disabled={loading} className='bg-red-900 w-20 h-10 rounded text-sm text-white cursor-pointer hover:bg-red-200 '>{loading?"Logging out...":"Log out"}</button>
                </div>
        </div>

        <div className='flex-1'>
            <Outlet/>

        </div>

    </div>
  )
}

export default PatientSidebar