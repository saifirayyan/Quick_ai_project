import { FileText, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';
import { useAuth } from '@clerk/clerk-react';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const ReviewResume = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  const {getToken} = useAuth();
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append('resume', input);
      
      const {data} = await axios.post('/api/ai/resume-review', formData, {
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
          <Sparkles className="w-6 text-[#00DA83]" />
          <h1 className="text-xl font-semibold">Resume Review</h1>
        </div>
          <p className='mt-6 text-sm font-medium'>Upload image</p>
          <input
            type='file'
            accept='application/pdf'
            onChange={(e) => setInput(e.target.files[0])}
            required
            className='p-2 px-3 mt-2 outline-none text-sm rounded-md border w-full cursor-pointer border-gray-300 text-gray-600'
          />
          <p className='mt-1 font-light text-xs text-gray-500'>Supports PDF file only.</p>

            <button type='submit' className='mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#00DA83] to-[#009BB3] cursor-pointer text-white p-2 rounded-md hover:scale-x-[0.99]  transition-all duration-200'>
               {loading ? 
                <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> 
                : <FileText className='w-5' />}
              Review Resume
            </button>
      </form>

      {/* right */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96 max-h-[600px]">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#00DA83]" />
              <h1 className='text-xl font-semibold'>Analysis Results</h1>
            </div>
            {content ? (
              <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
                <div className="reset-tw">
                  <Markdown>{content}</Markdown>
                </div>
              </div>
            ) : (<div className="flex-1 flex justify-center items-center">
              <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
                <FileText className='w-9 h-9' />
                <p className='text-center'>Upload your resume and click "Review Resume" to get started</p>
              </div>
            </div>)}
      </div>
    </div>
  )
}

export default ReviewResume