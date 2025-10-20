import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchPosts = async() => {   // 👈 named export
  console.log("fello of api create")
  const res= await api.get("/posts");
  return res.status===200 ? res.data:[];
};

export const indi = async (id)=>{
  const res= await api.get(`/posts/${id}`);
  return res.status===200 ? res.data:[];
}

export const deletePost = (id)=>{
  console.log("fello of api detel")
  return api.delete(`/posts/${id}`)
}

export const updatePost = (id)=>{
  console.log("fello of api update")
  return api.patch(`/posts/${id}`,{title:"yes updated"})
}


export const fetchUsers = async({pageParam=1}) =>{
  try {
    const res = await axios.get(`https://api.github.com/users?per_page=10&page=${pageParam}`);
    return res.data;
  } catch (error) {
    console.log("error:",error)
  }
}