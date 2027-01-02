import React, { useState } from 'react'
import {  Plus } from 'lucide-react'


interface SlotDetails{
    sno:number,
    date:string,
    slot:"Morning (fasting)" | "After breakfast" | "After lunch" | "After dinner" | "",
    value:string,


}

interface SlotErrors {
    date?: string;
    value?: string;
    slot?: string;
}






const PatientAdd = () => {

    const emptySlot=(sno:number):SlotDetails=>({
          sno,
          date:"",
          slot:"",
          value:""
    })


    const [slot,setSlot]=useState<SlotDetails[]>([])
    const [errors, setErrors] = useState<Record<number, SlotErrors>>({})
    const[block,setBlock]=useState(false)

    const add_slot=()=>{

        setSlot((prev)=>{
            const next=[...prev,emptySlot(prev.length + 1)];
            return next
        })
    }

    const handleChange=(rowid:number,field:keyof SlotDetails,value:string)=>{

        setSlot((prev)=>
            prev.map((m)=>(
                m.sno === rowid ? {...m,[field]:value}:m
            ))
        )

        if(field === "date"){

                        let today = new Intl.DateTimeFormat("en-CA", {
                            timeZone: "Asia/Kolkata",
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit"
                        }).format(new Date());

                        if(value > today){
                            setErrors((prev)=>({
                                ...prev,
                                [rowid]:{
                                    ...prev[rowid],
                                    date:"Date cannot be in the future"
                                }
                            }))

                            setBlock(true)
                        }else{
                            setErrors((prev) => ({
                                ...prev,
                                [rowid]: {
                                    ...prev[rowid],
                                    date: ""
                                }
                            }))

                            setBlock(false)
                        }

        }

        if(field === "value"){
            if(value.trim()=== ""){
                setErrors((prev)=>({
                    ...prev,
                    [rowid]:{
                        ...prev[rowid],
                        value:"Please enter a glucose value."
                    }
                }))
                setBlock(true)


            }else if(Number(value)<40 || Number(value)>600){
                setErrors((prev)=>({
                    ...prev,
                    [rowid]:{
                        ...prev[rowid],
                        value:"Value must be between 40 and 600 mg/dl."
                    }
                }))
                setBlock(true)

            }
            else{
                 setErrors((prev)=>({
                    ...prev,
                    [rowid]:{
                        ...prev[rowid],
                        value:""
                    }
                }))
                setBlock(false)

            }
        }

        if(field === "slot"){
            
        }



    }

    const ok=()=>{
        console.log(slot)
    }


  return (
    <div className='m-20'>
        <div className='mb-13'>
               <p onClick={!block ? add_slot : undefined} className={`bg-blue-400 w-25 h-10 hover:cursor-pointer hover:bg-blue-300 text-center flex justify-center items-center rounded-sm gap-2 font-semibold text-lg ${block? "cursor-not-allowed opacity-50":"hover:cursor-pointer hover:bg-blue-300"}`}>
                   <Plus/> Add
                </p>
        </div>
        {
            slot.map((slo,idx)=>(
                <div key={idx} className="grid grid-cols-[15rem_minmax(0,.5fr)_13.5rem] gap-x-20 mt-5  text-gray-800   ">
                    
                    
                    
                    <div>
                        <div>
                            <p className='ml-5'> Date :<input type='date' value={slo.date} onChange={(e)=>handleChange(slo.sno,"date",e.target.value)}  className='p-2 border rounded-sm ml-2'/></p>
                        </div>
                        <div>
                           {errors[slo.sno]?.date &&(
                             <p className='ml-5 text-red-600 '> {errors[slo.sno].date}</p>
                           )}
                        </div>
                    </div>


                   <div>
                      <div>
                         <p>Value :<input type='number' value={slo.value} onChange={(e)=>handleChange(slo.sno,"value",e.target.value)}  className='p-2 border pl-2 font-semibold text-xl rounded-sm ml-2 w-30'/> <span className='font-bold'>mg/dl</span></p>
                      </div>
                      <div>
                        {errors[slo.sno]?.value &&(
                            <p className='ml-2 text-red-600 '> {errors[slo.sno].value}</p>
                        )}
                      </div>
                   </div>
                    
                    
                    
                    <div>
                        <div>
                            <p>Slot :   <select className='border rounded-sm p-2' value={slo.slot} onChange={(e)=>handleChange(slo.sno,"slot",e.target.value)}>
                                            <option value="">Select Slot</option>
                                            <option value="Morning (fasting)">Morning (fasting)</option>
                                            <option value="After breakfast">After breakfast</option>
                                            <option value="After lunch">After lunch</option>
                                            <option value="After Dinner">After Dinner</option>
                                         </select>
                            </p>    
                        </div>
                        <div>
                            <p className='ml-5 text-red-600 '>Date cannot be in future</p>  
                        </div>
                    </div>
                    
                </div>
            ))
        }

        <button onClick={ok} className='w-20 h-10 mt-5 bg-green-400 rounded-sm hover:bg-green-300 hover:cursor-pointer'>submit</button>
    </div>
  )
}





export default PatientAdd