import React from 'react'
import { useAppContext } from '../context/Appcontext'

const Home = () => {
    const {user}=useAppContext()
  return (
    <div className='text-2xl bg-red-600'>{user}</div>
  )
}

export default Home