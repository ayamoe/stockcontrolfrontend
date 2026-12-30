import { RouterProvider,createBrowserRouter, useSearchParams } from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query";
import { useContext,createContext, useState } from "react";
import Layout from "./Components/Layouts/Layout"
import Login  from "./Pages/login";
import AuthProvider from "./Context/AuthContext";
import Dashboard from "./Pages/Dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import FixeAssetTable from "./Pages/StockActivity/AssignmentHistory/AssignmentHistory";
import ItemModal from "./Components/Common/Modal/ItemModal";
import FixeAssetForm from "./Components/Common/Forms/FixedAssetForm";
import UserList from "./Pages/Users/UserList";
import Product from "./Pages/Products/Product";
import ActivityLog from "./Pages/StockActivity/Activity/ActivityLog";
import RoleManagement from "./Pages/Settings/RoleManagement";
import AssetDetails from "./Components/Common/Forms/DetailForm";
import UserActivity from "./Pages/Users/AssetMaintenance";
import Reports from "./Pages/Reports/Reports";
import Department from "./Pages/Users/Department";
import { Toaster } from "react-hot-toast";


const AppContext = createContext();
export function useApp(){
  return useContext(AppContext);
}
export const queryClient = new QueryClient();
const router = createBrowserRouter([
   {
    path: "/login",
    element: <Login />,
  },
 {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            path : "/pabx",
            element : <Product name="pabx" pagehead={true}/>
          },
          {
            path : "/nvrdvr",
            element : <Product name = "nvrdvr" pagehead={true}/>
          },
          {
            path: "/",
            element: <Dashboard />,
          },
          {
            path: "/printer",
            element: <Product name="printer" pagehead={true}/>,
          },
          {
            path: "/cctv",
            element: <Product name="cctv" pagehead={true} />,
          },
          {
            path: "/item",
            element: <Product name="item"  />,
          },
          {
            path: "/ups",
            element: <Product name="ups" pagehead={true} />,
          },
          {
            path: "/accessories",
            element: <Product name="accessory" pagehead={false} />
          },
          {
            path: "/assignmenttable",
            element : <FixeAssetTable/>
          },
          {
            path : "/assignmentform",
            element: <FixeAssetForm/>
          },
          {
            path: "/computer",
            element : <Product name="computer" pagehead={true}/>
          },
          {
            path: "/monitor",
            element: <Product name="monitor" pagehead={true} />,
          },
          {
            path: "/networkdevice",
            element : <Product name="networkdevice" pagehead={true}/>
          },
          {
            path : "/mobiledevice",
            element : <Product name="mobiledevice" pagehead={true}/>
          },
          {
            path : "/tv",
            element : <Product name="tv" pagehead={true}/>
          },{
            path : "/storageDevice",
            element : <Product name="storagedevice"/>
          },
          {
            path : "/computerParts",
            element : <Product name="computerparts"/>

          },
          {
            path : "users",
            element : <UserList/>
          },
          {
            path : "/server",
            element : <Product name="server" pagehead={true}/>
          },{
            path : "/tools",
            element : <Product name="ittools"/>
          },
          {
            path : "/cable",
            element : <Product name="cable"/>
          },{
            path : "/activitylog",
            element : <ActivityLog/>
          },
          {
            path : "/settings",
            element : <RoleManagement name="Role"/>
          },{
            path : "/details",
            element : <AssetDetails/>
          },
          {
            path : "/department",
            element : <Department/>
          },
          {
            path : "/useractivity",
            element : <UserActivity/>
          },
          {
            path : "/reports",
            element : <Reports/>
          }
        ],
      },
      
    ],
  },
 
 
])

export default function App(){
  const [mode,setMode]=useState(false);
  const [pagename,setPageName]=useState();
  const [pagesize,setPageSize]=useState({page : 0,size : 20});
  return (
    <AuthProvider>
          <AppContext.Provider value={{mode,setMode,pagesize,setPageSize,pagename,setPageName}}>
            <QueryClientProvider client={queryClient}>
                          <RouterProvider router={router}/>
                          <Toaster
                              position="top-right"
                              reverseOrder={false}
                              toastOptions={{
                                  duration: 3000
                              }}
                          />
            </QueryClientProvider>
            <ItemModal/>
         </AppContext.Provider>
        
    </AuthProvider>
  )

}