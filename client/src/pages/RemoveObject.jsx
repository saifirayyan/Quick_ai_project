import { Scissors, Sparkles } from 'lucide-react';
import  { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
    const [input, setInput] = useState('');
    const [object, setObject] = useState('');
    const [loading, setLoading] = useState(false);
    const [content, setContent] = useState('');
     const {getToken} = useAuth();
    const onSubmitHandler = async (e) => {
      e.preventDefault();
      try {
        setLoading(true);
        if(object.split(' ').length > 1){
          return toast('You can erase only one object at a time');
        }
        const formData = new FormData();
        formData.append('image', input);
        formData.append('object', object);
        const {data} = await axios.post('/api/ai/remove-object', formData, {
          headers: {
            Authorization: `Bearer ${await getToken()}`
          }
        });
        if(data.success) {
          setContent(data.content);
        }else{
          toast.error(data.message || 'Something went wrong');
        }
      } catch (error) {
        toast.error(error.message || 'Something went wrong');
      }finally{
        setLoading(false);
      }
    }
  return (
    <div className='h-full p-6 overflow-y-scroll flex items-start flex-wrap gap-4 text-slate-700'>
      {/* left */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 text-[#4A7AFF]" />
          <h1 className="text-xl font-semibold">Object Removal</h1>
        </div>
          <p className='mt-6 text-sm font-medium'>Upload image</p>
          <input
            type='file'
            accept='image/*'
            onChange={(e) => setInput(e.target.files[0])}
            required
            className='p-2 px-3 mt-2 outline-none text-sm rounded-md border w-full cursor-pointer border-gray-300 text-gray-600'
          />
          <p className='mt-6 text-sm font-medium'>Describe object to remove</p>
          <textarea
            rows={4}
            value={object}
            onChange={(e) => setObject(e.target.value)}
            required
            placeholder='e.g., car in background, tree from the image'
            className='p-2 px-3 mt-2 outline-none text-sm rounded-md border w-full border-gray-300'
          />
          <p className='mt-1 font-light text-xs text-gray-500'>Be specific about what you want to remove</p>
          <br />
            <button type='submit' className='mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#417DF6] to-[#8E37EB] cursor-pointer text-white p-2 rounded-md hover:scale-x-[0.99]  transition-all duration-200'>
              {loading ? 
                <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> 
                : <Scissors className='w-5' />}
              Remove Object
            </button>
      </form>

      {/* right */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96">
            <div className="flex items-center gap-3">
              <Scissors className="w-5 h-5 text-[#437AF5]" />
              <h1 className='text-xl font-semibold'>Processed Image</h1>
            </div>
            {content ? (
              <div className="mt-3">
                <img src={content} alt="image" className='h-full w-full' />
              </div>
            ) : (
              <div className="flex-1 flex justify-center items-center">
              <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
                <Scissors className='w-9 h-9' />
                <p className='text-center'>Upload an image and describe what to remove</p>
              </div>
            </div>
            )}
      </div>
    </div>
  )
}

export default RemoveObject