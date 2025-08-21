import {type RouteObject, useNavigate} from "react-router";


export const mainRoute = "/pets"

export const petsRoutes: RouteObject[] = [
    {
        path: '/',
        element:<Home/>
    },
    {
      path: mainRoute,
      element:<p>this place for future's pets, not ready yet</p>
    },
    {
        path: '/help',
        element: <p>This is a website for pet shopping</p>
    }

]

function Home() {

    const navigate = useNavigate()

    return (
        <>
            <button onClick={ () => {
                navigate(mainRoute)
            }}>Pets</button>


            <button onClick={ () =>
            {
                navigate('/help')
            }}>Help</button>

        </>
        )


}