import { Heading } from '@/index'
import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const users = [
  {
    id: "MHL-S021",
    staffName: "Oluwafemi MIchael",
    department: "Retails",
    role: "Instructor",
    center: "Lekki",
  },
  {
    id: "MHL-S041",
    staffName: "MIchael David",
    department: "Retails",
    role: "Instructor",
    center: "Lekki",
  },
  {
    id: "MHL-S023",
    staffName: "Ogah Victorial",
    department: "Retails",
    role: "Instructor",
    center: "Lekki",
  },
  {
    id: "MHL-G006",
    staffName: "Steve Daniel",
    department: "Managers",
    role: "General Manger",
    center: "Head Office",
  },
  {
    id: "MHL-S042",
    staffName: "Gloria Johnson",
    department: "Retails",
    role: "Instructor",
    center: "Victoria Island",
  },
  {
    id: "MHL-S028",
    staffName: "Damilola Rachael",
    department: "Retails",
    role: "Instructor",
    center: "Surulare",
  },
  {
    id: "MHL-S028",
    staffName: "Bimbo David",
    department: "Retails",
    role: "Manger",
    center: "Ikeja",
  },
  {
    id: "MHL-S028",
    staffName: "Dele Okaola",
    department: "Retails",
    role: "Instructor",
    center: "Egbeda",
  },
  {
    id: "MHL-S028",
    staffName: "James Esther",
    department: "Retails",
    role: "Manger",
    center: "Surulare",
  },
  {
    id: "MHL-S028",
    staffName: "Amarachi Sarah",
    department: "Retails",
    role: "Manger",
    center: "Lekki",
  },





]


const Users = () => {
  return (
    <div className="w-full flex flex-col h-full gap-5">
      <Heading title="Users" />

      <div>
        <Table>
          <TableHeader>
            <TableRow className={"bg-blue-950"}>
              <TableHead className="w-10">S/N</TableHead>
              <TableHead >ID</TableHead>
              <TableHead>Staff Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Center</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-medium">{user.id}</TableCell>
                <TableCell className="font-medium">{user.staffName}</TableCell>
                <TableCell>{user.department}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{user.center}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <Pagination className={"mt-10"}>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}


const UserList = () => {
  return (
    <li className='grid grid-cols-5'>
      <p>MHL-0032-08</p>
      <p>Oluwafemi Michael</p>
      <p>Admin</p>
      <p>Portfolio</p>
      <div>
        <View />
      </div>
    </li>
  )
}

export default Users
