import React, { useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from  "recharts"

const PatientReport = () => {

  type GlucoseReadings = {
  date: string;
  value: number;
};

const data: GlucoseReadings[] = [
  { date: "Fasting", value: 85 },
  { date: "Breakfast", value: 120 },
  { date: "Lunch", value: 145 },
  { date: "Dinner", value: 100 },

];


type GlucoseReading = {
  date: string;
  slot: string;
  value: number;
};

const readings: GlucoseReading[] = [
  { date: "15 Oct", slot: "Morning (fasting)", value: 85 },
  { date: "15 Oct", slot: "After breakfast", value: 120 },
  { date: "15 Oct", slot: "After lunch", value: 145 },
  { date: "15 Oct", slot: "After dinner", value: 100 },
  
];





  const[select,setSelect]=useState("today")

  return (
    <div className='pb-20'>

          <div className='flex gap-10 justify-center mt-15'>
                  <button onClick={()=>setSelect("today")}  className={`w-50  ${select === "today" ? "bg-blue-500":"bg-slate-400 hover:bg-blue-400"} hover:cursor-pointer  text-white p-2 rounded-lg `}>Today</button>
    
                     <button  onClick={()=>setSelect("month-to-date")}  className={`w-50 relative  ${select === "month-to-date" ? "bg-blue-500":"bg-slate-400 hover:bg-blue-400"} hover:cursor-pointer  text-white p-2 rounded-lg `}>
                          Month-to-date 
                           {
                            select === "month-to-date" ?
                              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 text-black whitespace-nowrap">
                                  <input type="date" />
                               </span>
                               :""
                           }
                      </button>
                 
                  <button   onClick={()=>setSelect("monthly")} className={`w-50  ${select === "monthly" ? "bg-blue-500":"bg-slate-400 hover:bg-blue-400"} hover:cursor-pointer  text-white p-2 rounded-lg `}>Monthly</button>         
                 
           </div>




           <div className="mt-15 flex flex-wrap gap-15 justify-center  text-center  ">
              <StatusCard title="Total Reading"  value={4} symbol="" color="bg-blue-50 text-blue-700" />
              <StatusCard title="Average"  value={102} symbol="mg/dl"  color="bg-indigo-50 text-indigo-700" />
           </div>

           <div className="mt-8 flex flex-wrap gap-15 justify-center text-center ">
              <StatusCard title="Highest"  value={102} symbol="mg/dl"  color="bg-red-50 text-red-700" />
              <StatusCard title="Lowest"  value={102} symbol="mg/dl" color="bg-green-50 text-green-700" />
           </div>




             <div className=' h-100 w-full max-w-5xl mx-auto mt-15 pb-20'>

              <p className='text-2xl font-semibold m-10'>Chart ({select})</p>

                 <ResponsiveContainer width="100%" height="100%" >
                    <LineChart data={data} margin={{ top: 50, right: 30, left: 20, bottom: 10 }}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#E5E7EB"
                        />

                        <XAxis
                          dataKey="date"
                          tick={{ fontSize: 11, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                          interval={0}
                          angle={-20}
                          textAnchor="end"
                          height={65}
                          padding={{left:50}}
                        />
                        <YAxis
                          domain={["auto", "auto"]}
                          tick={{ fontSize: 12, fill: "#6B7280" }}
                          axisLine={false}
                          tickLine={false}
                          width={30}
                        />

                        <Tooltip
                          contentStyle={{
                            borderRadius: "10px",
                            border: "1px solid #E5E7EB",
                          }}
                          formatter={(value) => [`${value} mg/dL`, "Glucose"]}
                        />

                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#4762FF"
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: "#4762FF" }}
                          activeDot={{ r: 6 }}
                        />


                       
                    </LineChart>
                 </ResponsiveContainer>
              </div>





             <div className="mt-10  mx-20 rounded-xl   border-2 border-gray-200">
                  <table className="w-full text-left text-sm border-2 ">
                    <thead className="bg-gray-50 text-gray-600">
                      <tr className='border'>
                        <th className="px-5 border-r py-3 font-medium">Date</th>
                        <th className="px-5 border-r py-3 font-medium">Slot</th>
                        <th className="px-5 py-3 font-medium">Value</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                      {readings.map((reading, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-5 border-r py-4 text-gray-700">
                            {reading.date}
                          </td>

                          <td className="px-5 border-r py-4 text-gray-700">
                            {reading.slot}
                          </td>

                          <td className="px-5 py-4">
                            <span className="font-semibold text-gray-900">
                              {reading.value}
                            </span>
                            <span className="ml-1 text-xs text-gray-500">
                              mg/dL
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
              </div>


            



     


          
      
    </div>
  )
}



interface StatusCardProps {
  title: string;
  value: number | null;
  color: string;
  symbol:string | null
}

const StatusCard = ({
  title,
  value,
  color,
  symbol
}: StatusCardProps) => {
  return (
    <div className={`flex flex-col items-center text-center justify-center ${color} rounded-xl border border-slate-200  p-5 shadow-sm w-70 h-40 `}>

        <p className="text-2xl font-semibold ">{title}</p>
        <p className="mt-1 text-3xl font-bold ">{value} {symbol}</p>
      
    </div>
  );
};






export default PatientReport