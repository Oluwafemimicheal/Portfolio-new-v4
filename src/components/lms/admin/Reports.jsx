import { Heading } from '@/index'
import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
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
import { cn } from 'cn'

const users = [
  {
    id: "STN-WDL-00034",
    username: "Effiona Deborah",
    center: "Lekki",
    role: "Student",
    reason: "I haven't received my certificate yet, since 2month ago, i round up my course.",
    review: "pending",
    file: ""
  },
  {
    id: "INS-WDL-1082",
    username: "Mr. Segun",
    center: "Surulere",
    role: "Instructor",
    reason: "I need a new laptop or desktop at my classroom to lecture, the previous one is bad currently.",
    review: "action",
    file: "Report.docx"
  },
  {
    id: "MNG-LEK-002",
    username: "Mrs Temitayo",
    center: "Lekki",
    role: "Manager",
    reason: "Our center building need to be renovated because of the crakes in some classrooms.",
    review: "pending",
    file: "Report.pdf"
  },
  {
    id: "STN-WDL-00021",
    username: "Innocent ogeh",
    center: "Lekki",
    role: "Student",
    reason: "Instructor is not focusing on is job is preaching jesus christ instead of teaching.",
    review: "resolved",
    file: ""
  },
  {
    id: "MNG-AKT-012",
    username: "Mr. Opeyemi",
    center: "Akute",
    role: "Manager",
    reason: "We are currently lacking diesel in the center",
    review: "resolved",
    file: "Report.png"
  },
  {
    id: "MNG-SRL-023",
    username: "Mrs Temitayo",
    center: "Lekki",
    role: "Manager",
    reason: "Issue with the center generator battery",
    review: "action",
    file: "Report.docx"
  },
  {
    id: "INS-SWD-0223",
    username: "Oluwafemi MIchael",
    center: "Victoria Island",
    role: "Instructor",
    reason: "There's no internet provide for me and my students in the classroom.",
    review: "action",
    file: ""
  },
  {
    id: "STN-DLY-00144",
    username: "Temitope Dayo",
    center: "Ikorodu",
    role: "Student",
    reason: "No computer to learn in the center.",
    review: "pending",
    file: "Report.pdf"
  },

]

const Reports = () => {
  return (
    <div className="w-full space-y-5">
      <Heading title="Reports" />

      <div>
        <Table>
          <TableHeader>
            <TableRow className={"bg-blue-950"}>
              <TableHead className="w-10">S/N</TableHead>
              <TableHead >ID</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Center</TableHead>
              <TableHead>Review</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>File</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-medium">{user.id}</TableCell>
                <TableCell className="font-medium">{user.username}</TableCell>
                <TableCell>{user.center}</TableCell>
                <TableCell ><span className={cn(user.review === "pending" && "text-orange-300 bg-orange-400/30", user.review === "action" && "text-blue-300 bg-blue-400/30", user.review === "resolved" && "text-green-300 bg-green-400/30", "px-3 py-0.5 rounded-full flex items-center justify-center w-max")}>{user.review}</span></TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{user.reason.length > 25? user.reason.substring(0, 25) + "..." : user.reason}</TableCell>
                <TableCell>{user.file? user.file : "No file"}</TableCell>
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

export default Reports
