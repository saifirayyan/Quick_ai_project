import { Image, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {
  const imageStyle = [
      'Realistic', 'Ghibli', 'Anime', 'Cartoon', '3D', 'Fantasy', 'Sci-Fi', 'Nature', 'Portrait'
    ]
    const [selectedStyle, setSelectedStyle] = useState(imageStyle[0]);
    const [input, setInput] = useState('');
    const [publish, setPublish] = useState(false)
    const [loading, setLoading] = useState(false);
    const [content, setContent] = useState('');

    const {getToken} = useAuth();
    const onSubmitHandler = async (e) => {
      e.preventDefault();
      try {
        setLoading(true);
        const prompt = `Generate an image of "${input}" in the style of "${selectedStyle}"`;
        const {data} = await axios.post('/api/ai/generate-image', {prompt, publish}, {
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
          <Sparkles className="w-6 text-[#00AD25]" />
          <h1 className="text-xl font-semibold">AI Image Generator</h1>
        </div>
          <p className='mt-6 text-sm font-medium'>Describe Your Image</p>
          <textarea
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
            placeholder='Describe what you want to see in the image..'
            className='p-2 px-3 mt-2 outline-none text-sm rounded-md border w-full border-gray-300'
          />
          <p className='mt-5 font-medium text-sm'>Style</p>

          <div className="mt-3 flex flex-wrap gap-3 max-sm:w-9/12">
            {imageStyle.map((item, index) => (
              <span onClick={() => setSelectedStyle(item)} key={index} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedStyle === item ? 'bg-blue-50 text-blue-700' : 'text-gray-500 border-gray-300'}`}>{item}</span>
            ))}
          </div>
          <div className="my-6 flex items-center gap-2">
            <label className="relative cursor-pointer">
              <input type="checkbox" checked={publish} onChange={(e) => setPublish(e.target.checked)} className='sr-only peer' />

              <div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition"></div>
              <span className="absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4"></span>
            </label>
            <p className='text-sm text-gray-600'>Publish to community</p>
          </div>

          <button type='submit' className='mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#00AD25] to-[#04FF50] cursor-pointer text-white p-2 rounded-md hover:scale-x-[0.99]  transition-all duration-200'>
            {loading ? 
                <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> 
                : <Image className='w-5' />}
            Generate Image
          </button>
      </form>

      {/* right */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96">
            <div className="flex items-center gap-3">
              <Image className="w-5 h-5 text-[#00AD25]" />
              <h1 className='text-xl font-semibold'>Generated image</h1>
            </div>
            {content ? (
              <div className="mt-3 h-full">
                <img src={content} alt="generated image" className='h-full w-full' />
              </div>
            ) : (
              <div className="flex-1 flex justify-center items-center">
              <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
                <Image className='w-9 h-9' />
                <p className='text-center'>Describe an image and click "Generate Image" to get started</p>
              </div>
            </div>
            )}
      </div>
    </div>
  )
}

export default GenerateImages