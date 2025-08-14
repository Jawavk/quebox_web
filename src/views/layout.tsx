// import { useEffect } from 'react';
// import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import ElegantHeader from "@containers/Header";
import SidebarMenu from "@containers/SideBar";
import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

// // Main Layout with Header and Sidebar
// const MainLayout = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const DashboardComponent = location.pathname === '/dashboard';
//   const roleMapping = location.pathname === '/mapping/role-permission-mapping';
//   const moduleMapping = location.pathname === '/mapping/module-menu-mapping';
//   const menuMapping = location.pathname === '/mapping/module-mapping';

//   useEffect(() => {
//     if (location.pathname === '/') {
//       navigate('/dashboard');
//     }
//   }, [location, navigate]);

//   return (
//     <div className="flex h-screen bg-gray-50">
//       <div className="flex-1 flex flex-col">
//         <main className={`flex-1 ${!(DashboardComponent || roleMapping || moduleMapping || menuMapping) ? 'p-6' : ''} overflow-auto`}>
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// // Empty Layout for Auth pages
// const EmptyLayout = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Outlet />
//     </div>
//   );
// };

// // Layout wrapper that determines which layout to use
// const Layout = () => {
//   const location = useLocation();
//   const authPaths = ['/login', '/signin', '/signup']; // Add any other auth-related paths

//   // Check if current path is an auth path
//   const isAuthPage = authPaths.includes(location.pathname);

//   return isAuthPage ? <EmptyLayout /> : <MainLayout />;
// };

// export default Layout;


// import ElegantHeader from '@containers/Header';
// import SidebarMenu from '@containers/SideBar';
// import { useEffect } from 'react';
// import { Outlet, useLocation, useNavigate } from 'react-router-dom';

// // Main Layout with Header and Sidebar
// const MainLayout = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const Dashboard = location.pathname === '/dashboard';


//   useEffect(() => {
//     if (location.pathname === '/') {
//       navigate('/dashboard');
//     }
//   }, [location, navigate]);

//   return (
//     <div className="flex h-screen bg-gray-50">
//       <SidebarMenu isHovered={undefined} setIsHovered={undefined}/>
//       <div className="flex-1 flex flex-col">
//         <ElegantHeader paths={[]}/>
//         <main className={`flex-1 ${!(Dashboard) ? 'p-6' : ''} overflow-auto`}>
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// // Empty Layout for Auth pages
// const EmptyLayout = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Outlet />
//     </div>
//   );
// };

// // Layout wrapper that determines which layout to use
// const Layout = () => {
//   const location = useLocation();
//   const authPaths = ['/login', '/signin', '/signup']; // Add any other auth-related paths

//   // Check if current path is an auth path
//   const isAuthPage = authPaths.includes(location.pathname);

//   return isAuthPage ? <EmptyLayout /> : <MainLayout />;
// };

// export default Layout;

const Layout = ({ children }: any) => {

  const location = useLocation();
  const navigate = useNavigate();

  // Redirect to dashboard if logged in and on the root path
  useEffect(() => {
    if (location.pathname === '/') {
      navigate('/dashboard');
    }
  }, [location, navigate]);

  return (
    <div className="flex h-screen bg-gray-50">
      <SidebarMenu />
      <div className="flex-1 flex flex-col">
        <ElegantHeader paths={[]} />
        {/* <main className={`flex-1 ${!() ? 'p-6' : ''} overflow-auto`}> */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};


export default Layout;