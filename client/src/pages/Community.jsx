import { useAuth, useUser } from '@clerk/clerk-react';
import React, { useEffect, useState } from 'react'
import { dummyPublishedCreationData } from '../assets/assets';
import { Heart } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const {user} = useUser();
  const {getToken} = useAuth();

  const fetchCreations = async () => {
    try {
      // setLoading(true);
      const {data} = await axios.get('/api/user/get-publish-creations',{
        headers: {
          Authorization: `Bearer ${await getToken()}`
        }
      })
      if(data.success){
        setCreations(data.creations)
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }
  const likeToggle = async (id) => {
    try {
      const {data} = await axios.post('/api/user/toggle-like-creation', {id}, {
        headers: {Authorization: `Bearer ${await getToken()}`}
      });
      if(data.success){
        toast.success(data.message);
        fetchCreations();
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if(user) {
      fetchCreations();
    }
  }, [user]);
  return loading? (
    <div className="flex h-full justify-center items-center">
      <span className="w-10 h-10 my-1 rounded-full border-3 border-primary border-t-transparent animate-spin"></span>
    </div>
  ) : (
    <div className='flex-1 flex h-full flex-col gap-4 p-6'>
      Creations
      <div className="bg-white w-full h-full rounded-xl overflow-y-scroll">
        {creations.map((item, index) => (
          <div key={index} className="relative group inline-block pl-3 pt-3 w-full sm:max-w-1/2 lg:max-w-1/3">
            <img src={item.content} alt="" className='h-full w-full object-center rounded-lg' />
            <div className="absolute bottom-0 top-0 right-0 left-3 flex gap-2 items-end justify-end group-hover:justify-between p-3 group-hover:bg-gradient-to-b from bg-transparent to-black/80 text-white rounded-lg">
              <p className='hidden text-sm group-hover:block'>{item.prompt}</p>
              <div className="flex gap-1 items-center">
                {item.likes.length}
                <Heart onClick={() => likeToggle(item.id)} className={`min-w-5 h-5 hover:scale-110 cursor-pointer ${item.likes.includes(user.id) ? 'fill-red-500 text-red-600' : 'text-white'}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Community