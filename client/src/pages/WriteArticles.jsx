import { Edit, Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import { useAuth } from '@clerk/react'
import axios from 'axios'
import toast from 'react-hot-toast'
import Markdown from 'react-markdown'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const WriteArticles = () => {
  const { getToken } = useAuth()

  const articleLength = [
    { length: 800, text: 'Short (500-800 words)' },
    { length: 1200, text: 'Medium (800-1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' },
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const prompt = `Write an article about ${input} in ${selectedLength.text}`
      const { data } = await axios.post('/api/ai/generate-article', {
        prompt,
        length: selectedLength.length,
      }, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })

      if (data.success) {
        setContent(data.content)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700">
      {/* left col */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3">
          <Sparkle className="w-6 text-[#4A7AFF]" />
          <h1 className="text-xl font-semibold">Article Configuration</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Article Topic</p>

        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          className="w-full p-2 px-2 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          placeholder="The future of artificial intelligence is..."
          required
        />

        <p className="mt-4 text-sm font-medium">Article Length</p>

        <div className="mt-3 text-sm gap-3 flex flex-wrap">
          {
            articleLength.map((item) => (
              <span
                onClick={() => setSelectedLength(item)}
                className={`text-xs px-4 py-1 border rounded-full cursor-pointer transition-colors ${selectedLength.text === item.text ? 'bg-blue-100 text-blue-700 border-blue-400' : 'text-gray-500 border-gray-300 hover:border-gray-400'}`}
                key={item.length}
              >
                {item.text}
              </span>
            ))
          }
        </div>
        <button
          disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {
            loading ? <span className='w-4 h-4 my-1 rounded-lg border-2 border-t-transparent animate-spin'></span> : <Edit className="w-5" />
          }
          Generate article
        </button>
      </form>
      {/* right col */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 h-[500px]">
  
  {/* Header (fixed) */}
  <div className="flex items-center gap-3">
    <Edit className="w-5 h-5 text-[#4A7AFF]" />
    <h1 className="text-xl font-semibold">Generated article</h1>
  </div>

  {/* Content area (scrollable) */}
  {!content ? (
    <div className="flex flex-1 justify-center items-center">
      <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
        <Edit className="w-9 h-9" />
        <p>Enter a topic and click "Generate article" to get started</p>
      </div>
    </div>
  ) : (
    <div className="mt-3 flex-1 overflow-y-auto text-sm text-slate-600">
      <div className="reset-tw">
        <Markdown>{content}</Markdown>
      </div>
    </div>
  )}
</div>
    </div>
  )
}

export default WriteArticles
