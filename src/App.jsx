import {createBrowserRouter, RouterProvider} from "react-router-dom"
import './App.css'
import MainLayout from "./components/Layouts/MAinLayout"
import Home from "./Pages/Home"
import FetchOld from "./Pages/FetchOld"
import FetchRQ from "./Pages/FetchRQ"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Indi from "./components/UI/Indi"
import InfiniteScroll from "./Pages/InfiniteScroll"

const router = createBrowserRouter([
  {
    path:"/",
    element:<MainLayout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/trad",
        element:<FetchOld/>
      },
      {
        path:"/rq",
        element:<FetchRQ/>
      },
      {
        path:"/rq/:id",
        element:<Indi/>
      },
      {
        path:"/infinite",
        element:<InfiniteScroll/>
      },
    ],
  }
])


function App() {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}/>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
