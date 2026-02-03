

import React from "react";
import { Outlet } from "react-router-dom";


import TopNavbar from "../menu/BarraNavegacion.jsx";
import Sidebar from "../Sidebar/Sidebar.jsx"; 

function AdminLayout() {
   
    const sidebarWidth = "260px";
    const navbarHeight = "60px";

 return (
 <div>

 <div
style={{
 position: "fixed",
top: 0,
left: 0,
 right: 0,
zIndex: 1000,
height: navbarHeight,
 }}
>
<TopNavbar />
  </div>


<div
style={{
 position: "fixed",
top: navbarHeight,
 left: 0,
bottom: 0,
width: sidebarWidth,
zIndex: 900,
 }}
 >
 <Sidebar />
 </div>


 <main 
                 className="main-content"
                 style={{
                    marginTop: navbarHeight,
                    marginLeft: sidebarWidth,
                    padding: "20px", 
                    minHeight: `calc(100vh - ${navbarHeight})`
                 }}
            >
<Outlet /> 
</main>
 </div>
 );
}
export default AdminLayout;