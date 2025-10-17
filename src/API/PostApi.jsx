
import axios from "axios"

const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com"
});
// Function For get() method
export const getPost = () =>{
    return api.get("/posts");
};

// Function For delete() method
export const deletePost = (id) => {
  return api.delete (`/posts/${id}`)
}

// Function For Post() method
export const postData = (post) => {
  return api.post("/posts",post)
}
