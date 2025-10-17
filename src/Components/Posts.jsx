import React from 'react'
import {getPost,deletePost} from '../API/PostApi'
import { useEffect,useState } from 'react'
import Form from './Form'

  // const [data, setData] = useState([])
  // const [updateDataApi, setupdateDataApi] = useState({})

const Posts = () => {

    const [data, setData] = useState([])

const getPostData = async() => {
  const res = await getPost();
  console.log(res.data);
  setData(res.data)
  
}

useEffect(() => {getPostData()}, []);
// delete - 
const handleDeletePost=async (id) => {
    try {
        const res = await deletePost(id);
        if(res.status === 200){
            const newUpdatedPosts = data.filter((curPost) => {
                return curPost.id !== id
            })
            setData(newUpdatedPosts)
        }
    } catch (error) {
        console.log("error");
        
    }
    
};

// const handleUpdatePost = (curElem) => setupdateDataApi(curElem)


  return (
    <>
      <h1>Axios CRUD operation</h1>
      <section>
        <Form data={data} 
              setData={setData} 
              />
      </section>
        <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            {/* <th>Edit</th> */}
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.body}</td>
              {/* <td>
                <button
                  style={{ backgroundColor: '#ffc107', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  onClick={()=>{ handleUpdatePost(curElem) }}
                >
                  Edit
                </button>
              </td> */}
              <td>
                <button
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  onClick={() => {
                    handleDeletePost(item.id)
                  }}
                  >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default Posts