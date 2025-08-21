import {createBrowserRouter, RouterProvider} from "react-router";
import {petsRoutes} from './PetRoutes.tsx'

function App() {
  return <RouterProvider router={createBrowserRouter(petsRoutes)}/>
}

export default App
