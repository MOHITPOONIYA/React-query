import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {fetchPosts,deletePost, updatePost} from "../API/api"
import { NavLink } from "react-router-dom"

const FetchRQ = () => {
  const {data,isError,isPending,error} = useQuery({
    queryKey:["posts"],
    queryFn:fetchPosts,
    staleTime:0,
    
  })

  const queryClient = useQueryClient();

  //! mutation to delete a element
const deleteData = useMutation({
  mutationFn:(id)=>deletePost(id),
  onSuccess:(apidata,postid)=>{//we have to make queryClient
    queryClient.setQueryData(["posts"],(postsdata)=>{
      return postsdata?.filter((post)=>post.id!=postid)
    })
  }
}) 

const updateData = useMutation({
  mutationFn:(id)=>updatePost(id),
  onSuccess:(apidata,postid)=>{//we have to make queryClient
    queryClient.setQueryData(["posts"],(postsdata)=>{
      return postsdata?.map((post)=>{
        return post.id==postid? {...post,title:apidata.data.title}:post;
      })
    })
  }
})

  console.log("fello befor loading")
  if(isPending) {
    return(
      <>
      {console.log("fello of loading")}
      <p style={{textAlign:"center"}}>Loading...</p>
      </>
    )
  }
  if(isError) {
    <>
    {console.log("fello of error")}
    return <p>{error}</p>
    </>
  }
  

  console.log("fello after error")
  return (
    <div>
      <ul>
        {data?.map((currE) => (
          <li key={currE.id}>
            <NavLink to={`/rq/${currE.id}`}>
              <p style={{fontWeight:700}}>{currE.title}</p>
              <p>{currE.body}</p>
              
            </NavLink>
            <button onClick={()=>deleteData.mutate(currE.id)}>Delete</button>
            <button onClick={()=>updateData.mutate(currE.id)}>Update</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FetchRQ
