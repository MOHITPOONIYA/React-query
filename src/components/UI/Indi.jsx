import { NavLink, useParams } from "react-router-dom";
import { indi } from "../../API/api";
import { useQuery } from "@tanstack/react-query";

const Indi = () => {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["post", id],
    queryFn: () => indi(id),  // 👈 wrapped in a function
    staleTime:50000,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div>
      <p><strong>ID:</strong> {data.id}</p>
      <p><strong>Title:</strong> {data.title}</p>
      <p><strong>Body:</strong> {data.body}</p>
      <NavLink to={"/rq"}> 
        <button>
          Go back
        </button>
      </NavLink>
    </div>
  );
};

export default Indi;
