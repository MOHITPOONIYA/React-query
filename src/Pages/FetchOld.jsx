import { fetchPosts } from "../API/api"; // 👈 
// befor using in api.jsx
//return res.status===200 ? res:[];


import { useState,useEffect } from "react";

const FetchOld = () => {
  const [posts,setPosts] = useState([]);
  const [isLoading,setIsLoading]=useState(true);
  const [isError,setIsError] = useState(false);

  const getPostes = async ()=>{
    try {
      const res = await fetchPosts();
      if(res.status===200){
        setPosts(res.data);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error)
      setIsError(true)
    }
    
  }

  useEffect(()=>{
    getPostes();
  },[])

  if(isError) return <p>Someting went wrong!</p>
  if(isLoading) return <p style={{textAlign:"center"}}>Loading...</p>

  return (
    <div>
      <ul>
        {posts.map((currE) => (
          <li key={currE.id}>
            <p style={{fontWeight:700}}>{currE.title}</p>
            <p>{currE.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FetchOld
