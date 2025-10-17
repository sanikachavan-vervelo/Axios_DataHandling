import React, { useState } from 'react'
import { postData } from '../API/PostApi'

const Form = ({ data, setData}) => {
  const [addData, setAddData] = useState({ title: "", body: "" })



  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const addPostData = async () => {
    const res = await postData(addData)
    if (res.status === 200 || res.status === 201) {
      setData([...data, res.data])
      setAddData({ title: "", body: "" })
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    addPostData()
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <div>
        <input type="text" name='title' placeholder='Title' value={addData.title} onChange={handleInputChange}/>
      </div>
      <div>
        <input type="text" name='body' placeholder='Description' value={addData.body} onChange={handleInputChange}/>
      </div>
      <div>
        <button type='submit' style={{backgroundColor:"black", color:"white", height:"37px",alignItems:"center", marginLeft:"20px"}}>Add</button>
      </div>
    </form>
  )
}

export default Form
