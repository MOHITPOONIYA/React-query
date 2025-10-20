import {createBrowserRouter, RouterProvider} from "react-router-dom"
import './App.css'
import MainLayout from "./components/Layouts/MainLayout.jsx"
import Home from "./Pages/Home.jsx"
import FetchOld from "./Pages/FetchOld.jsx"
import FetchRQ from "./Pages/FetchRQ.jsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Indi from "./components/UI/Indi.jsx"
import InfiniteScroll from "./Pages/InfiniteScroll.jsx"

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
