import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layout/MainLayout'
import GlobalLoader from '../components/GlobalLoader';



const Dashbaord = lazy(() => import("../pages/Dashboard"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"))
const Expenses = lazy(() => import("../pages/Expenses"));


const AppRoutes = () => {


    const router = createBrowserRouter([
        {
            path: "/",
            element: <MainLayout />,
            children: [
                {
                    index: true,
                    element: <Suspense fallback={<GlobalLoader/>}>
                        <Dashbaord />
                    </Suspense>
                },
                {
                    path: "expenses",
                    element: <Suspense fallback={<GlobalLoader label='Loading your expenses'/>}>
                        <Expenses />
                    </Suspense>
                },

            ]
        },

        {
            path: "*",
            element: <Suspense fallback={<h1>Loading...</h1>}>
                <NotFoundPage />
            </Suspense>
        }

    ])

    return (
        <RouterProvider router={router}/>
    )
}

export default AppRoutes
