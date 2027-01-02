
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import { useAppContext } from "../context/Appcontext";
import axios from "axios";




interface PaitentSignup{
    name:string,
    email:string,
    password:string,
    doctorId:string
}

interface Doctor {
    doctorId: string;
    doctorName: string;
}



const Signup = () => {



    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const {navigate}=useAppContext()


  const [formData, setFormData] = useState<PaitentSignup>({
    name: "",
    email: "",
    password: "",
    doctorId: "",
  });



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement> ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };



  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try{
      const resp=await api.post('/api/user/signup',formData)

      if(resp.data.success){
                alert("Registered successfully !");
                navigate('/login')
                
            }

    }catch(err){
   
      
           if (axios.isAxiosError(err)) {
                console.log("Backend response:", err.response?.data);
                setErrors(err.response?.data?.error || {});
            } 
    }

     
  };

  useEffect(()=>{

    const handle=async()=>{
      try{
        const res=await api.get('/api/user/drinfo')
        setDoctors(res.data.result);


      }catch(err){
        console.log(err)
      }
    }

    handle()

  },[])




  return (
    <div className="min-h-screen flex items-center justify-center  bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-200">

        {/* Header */}
        <div className="text-center mb-8 ">
          <h1 className="text-3xl font-bold text-slate-900">
            Create an account 
          </h1>
          
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 " >

          <div >
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              minLength={8}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Doctor Name
            </label>
             <select required value={formData.doctorId} name="doctorId" onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                 <option value="">Select</option>
                 {
                    doctors.map((dr)=>(
                        <option key={dr.doctorId} value={dr.doctorId}>Dr. {dr.doctorName.charAt(0).toUpperCase()+dr.doctorName.slice(1)}</option>
                    ))
                 }
                 
             </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-600 mt-7">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Sign in
          </Link>
        </p>

      </div>

      {(errors?.name || errors?.email || errors?.password) && (
            <p className="text-red-500 text-sm mt-10 border border-black p-5">
                {errors?.name?.[0]}
                {errors?.email?.[0]}
                {errors?.password?.[0]}
            </p>
        )}
    </div>
  );
};

export default Signup;
