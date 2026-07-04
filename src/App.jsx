import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [data, setData] = useState('')
  const [index, setIndex] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setData(response.data)
   }

  useEffect(function () {
    getData()
  }, [index])

  let printdata = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2'>Loading....</h3>

  if (data.length > 0) {
    printdata = data.map(function (elem, idx) {
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-40 w-44 hover:scale-95 bg-white rounded-xl overflow-hidden'>
            <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
          </div>
          <h2 className='flex justify-center font-semibold pt-3'>{elem.author}</h2>
        </a>
      </div>

    })
  }
  return (
    <div className='bg-black overflow-auto h-screen  text-white p-4'>
      <div className='flex flex-wrap gap-5 p-2'>
        {printdata}
      </div>

      <div className='flex justify-center gap-5 items-center' >
        <button onClick={() => {
          if (index > 1) {
            setIndex(index - 1)
            setData([])
          }
        }} className='bg-amber-500 p-1.5 active:scale-95 w-20 rounded-xl'>Prev

        </button>
        <h3>{index}</h3>
        <button onClick={() => {
          setIndex(index + 1)
          setData([])
        }} className='bg-amber-500 p-1.5 active:scale-95 w-20 rounded-xl'>Next</button>
      </div>
    </div>
  )
}

export default App
