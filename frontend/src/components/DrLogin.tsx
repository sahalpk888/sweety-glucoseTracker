import React, { useState } from 'react'
import { Link } from 'react-router'



interface DrLogin{
    email:string,
    password:string

}




const DrLogin = () => {


    const [formData,setFormData]=useState<DrLogin>({
            email:"",
            password:""
        })
    
    
        const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
            setFormData({
                ...formData,
                [e.target.name]:e.target.value
            })
    
        }
    
        const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
            e.preventDefault()
            console.log(formData)
    
        }


  return (
    <div className="min-h-screen flex items-center justify-center  bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-200">

        {/* Header */}
        <div className="text-center mb-8 ">
          <h1 className="text-3xl font-bold text-slate-900">
            Login
          </h1>
          
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 " >

          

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

          

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
           Log in
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-600 mt-7">
          Don't have an account?{" "}
          <Link
            to="/drsignup"
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default DrLogin