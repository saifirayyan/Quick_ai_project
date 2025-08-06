import { useAuth } from '@clerk/clerk-react';
import axios from 'axios';
import { Hash, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BlogTitles = () => {
  const blogCategories = [
      'General', 'Technology', 'Bussiness', 'Health', 'Lifestyle', 'Travel', 'Education', 'Food'
    ]
    const [selectedCategory, setSelectedCategory] = useState(blogCategories[0]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [content, setContent] = useState('');

    const {getToken} = useAuth();
    const onSubmitHandler = async (e) => {
      e.preventDefault();
      try {
        setLoading(true);
        const prompt = `Generate a blog title for the category "${selectedCategory}" with the keyword "${input}"`;
        const {data} = await axios.post('/api/ai/generate-blog-title', {prompt}, {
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
          <Sparkles className="w-6 text-[#8E37EB]" />
          <h1 className="text-xl font-semibold">AI Title Generator</h1>
        </div>
          <p className='mt-6 text-sm font-medium'>Keyword</p>
          <input
            type='text'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            required
            placeholder='The future of artificial intelligence is...'
            className='p-2 px-3 mt-2 outline-none text-sm rounded-md border w-full border-gray-300'
          />
          <p className='mt-5 font-medium text-sm'>Category</p>

          <div className="mt-3 flex flex-wrap gap-3 max-sm:w-9/12">
            {blogCategories.map((item, index) => (
              <span onClick={() => setSelectedCategory(item)} key={index} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedCategory === item ? 'bg-blue-50 text-blue-700' : 'text-gray-500 border-gray-300'}`}>{item}</span>
            ))}
          </div>
            <button type='submit' className='mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C341F6] to-[#8E37EB] cursor-pointer text-white p-2 rounded-md hover:scale-x-[0.99]  transition-all duration-200'>
              {loading ? 
                <span className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin'></span> 
                : <Hash className='w-5' />}
              Generate Title
            </button>
      </form>

      {/* right */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 flex flex-col min-h-96">
            <div className="flex items-center gap-3">
              <Hash className="w-5 h-5 text-[#8E37EB]" />
              <h1 className='text-xl font-semibold'>Generated titles</h1>
            </div>
            {content ? (
              <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
                <p className='reset-tw'>
                <Markdown>{content}</Markdown>
                </p>
              </div>
            ) : (
              <div className="flex-1 flex justify-center items-center">
              <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
                <Hash className='w-9 h-9' />
                <p className='text-center'>Enter keywords and click "Generate Titles" to get started</p>
              </div>
            </div>
            )}
      </div>
    </div>
  )
}

export default BlogTitles