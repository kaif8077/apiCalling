import React, { useEffect, useState } from 'react'

const App = () => {
  const [tabledata, setData] = useState([])
  const [name, setName] = useState("")
  const [debouncedName, setDebouncedName] = useState('')
  useEffect(() => {
    const fetchDAta = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await res.json()
        setData(data)
      
    }
    fetchDAta()
  }, [])
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedName(name);
    }, 500);
    return () => clearTimeout(timer)
  }, [name])

  const filterData = tabledata.filter(item => item.name.toLowerCase().includes(debouncedName.toLowerCase()))

  return (
    <div>
      <h2>name search</h2>
      <input type="text" placeholder=' enter search name' value={name} onChange={(e) => setName(e.target.value)} />
      {
        filterData.length===0?<p>not found</p>:<>
        {filterData.map(item => {
          return <p key={item.id}>{item.name}</p>
        })}</>
      }


    </div>
  )
}

export default App
