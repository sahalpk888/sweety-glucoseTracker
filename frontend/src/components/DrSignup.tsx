import React, { useState } from 'react'
import { Link } from 'react-router'
import api from '../api/api';
import axios from 'axios';
import { useAppContext } from '../context/Appcontext';



interface DrSignup{
    name:string,
    email:string,
    password:string,
}




const DrSignup = () => {

    const{navigate}=useAppContext()

    
      const [formData, setFormData] = useState<DrSignup>({
        name: "",
        email: "",
        password: "",
      });
     const [errors, setErrors] = useState<Record<string, string[]>>({});
    
    
    
      const handleChange = (e: React.ChangeEvent<HTMLInputElement> ) => {
        setFormData({
          ...formData,
          [e.target.name]: e.target.value,
        });
      };
    
    
    
      const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
         
          try {
            const resp = await api.post('/api/dr/signup', formData);

            if(resp.data.success){
                alert("Registered successfully !");
                navigate('/drlogin')
                
            }

        } catch (err) {

           if (axios.isAxiosError(err)) {
            console.log("Backend response:", err.response?.data);
                setErrors(err.response?.data?.error || {});
            } 
        }
        
    
    
        
      };


  return (
   <div className="min-h-screen flex flex-col items-center justify-center  bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-200">

        {/* Header */}
        <div className="text-center mb-8 ">
          <h1 className="text-3xl font-bold text-slate-900">
            Create an Doctor account 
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
            to="/drlogin"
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
  )
}

export default DrSignup