import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets'
import { Gem,Sparkles } from 'lucide-react'
import {useUser} from '@clerk/react'
import CreationItem from '../components/CreationItem'
import axios from 'axios'
import { useAuth } from '@clerk/react'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

function Dashboard() {
  const { getToken } = useAuth()
  const [creation,setCreation] = useState([])
  const {user} = useUser()
  const [loading, setLoading] = useState(false)

  const getDashboardData = async()=>{
    setLoading(true)
    // setCreation(dummyCreationData) 
    try {
      const {data} = await axios.get('/api/user/get-user-creations', {
        headers: {
          Authorization: `Bearer ${await getToken()}` 
        }
      })
      if(data.success){
        setCreation(data.creations);
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(()=>{
    getDashboardData()
  },[])

  return (
    <div className='h-full overflow-y-scroll p-6'>
      <div className="flex justify-start gap-4 flex-wrap">
        {/* Total card creation */}
        <div className="flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200">
          <div className="text-slate-600">
            <p className='text-sm'>Total Creations</p>
            <h2 className='text-xl font-semibold'>{creation.length}</h2>
          </div>
          <div className="w-10 h-10 rounded-lg bg-linear-to-br from-[#3588F2] to-[#0BB0D7] text-white flex justify-center items-center">
            <Sparkles className='w-5 text-white'/>
          </div>
        </div>

        {/* Activ e plan card */}
        <div className="flex justify-between items-center w-72 p-4 px-6 bg-white rounded-xl border border-gray-200">
          <div className="text-slate-600">
            <p className='text-sm'>Active Plan</p>
            <h2 className='text-xl font-semibold'>
              {user?.publicMetadata?.plan === 'premium' ? 'Premium' : 'Free'}
            </h2>
          </div>
          <div className="w-10 h-10 rounded-lg bg-linear-to-br from-[#3588F2] to-[#0BB0D7] text-white flex justify-center items-center">
            <Gem className='w-5 text-white'/>
          </div>
        </div>
      </div>

      {
        loading ? (
          <div className="flex justify-center items-center h-full">
            <span className="w-10 h-10 my-1 rounded-full border-3 border-primary border-t-transparent animate-spin"></span>
          </div>
        ) : (
          <div className="space-y-3">
            <p className='mt-6 mb-4'>Recent Creations</p>
            {
              creation.map((item)=> <CreationItem key={item.id} item={item} />)
            }
          </div>
        )
      }
      
    </div>
  )
}

export default Dashboard