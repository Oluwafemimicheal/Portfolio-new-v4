import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar'
import { sidebarLinks } from '@/data/lms/data'
import { Heading } from '@/index'
import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Admin = () => {
  return (
    <div className='flex h-screen w-full'>
      <Sidebar className={"p-3 bg-[#0b0c10]"}>
        <SidebarHeader className={"py-3 bg-none! bg-white rounded-sm text-blue-950 p-3 mb-10"}>

          <h1 className='font-semibold text-lg'>MixhLearn</h1>

        </SidebarHeader>
        <SidebarContent className={"space-y-0.5"}>
          {
            sidebarLinks.map((link, index) => (
              <SidebarMenuItem key={index}>
                <NavLink to={link.url} className={({ isActive }) =>
                  isActive ? "bg-white text-blue-950 p-2 w-full block rounded-sm" : "text-white bg-transparent p-2 w-full block rounded-sm hover:bg-white/10"
                }>{link.title}</NavLink>
              </SidebarMenuItem>
            ))
          }
        </SidebarContent>
      </Sidebar>

      <div className='grow w-full p-3'>
        <Outlet />
      </div>
    </div >
  )
}

export default Admin
