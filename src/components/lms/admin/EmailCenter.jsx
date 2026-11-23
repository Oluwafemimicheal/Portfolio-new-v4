import { Heading } from '@/index'
import { Mail } from 'lucide-react'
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

const EmailCenter = () => {
  return (
    <div className="w-full space-y-5 h-full overflow-y-auto scrollbar-none">
      <Heading title="Email Center" />

      <div className='grid lg:grid-cols-2 gap-5 p-2 h-full'>

        {/* Email Table List */}
        <div>
          <div className='flex gap-1 items-center text-muted-foreground'>
            <Mail size={18} />
            <p>Received Inbox</p>
          </div>

          <div className='scrollbar-thumb-gray-900'>
            <Table>
              <TableHeader>
                <TableRow className={"bg-blue-950"}>
                  <TableHead >ID</TableHead>
                  <TableHead>Review</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user, index) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.id}</TableCell>
                    <TableCell ><span className={cn(user.review === "pending" && "text-orange-300 bg-orange-400/30", user.review === "action" && "text-blue-300 bg-blue-400/30", user.review === "resolved" && "text-green-300 bg-green-400/30", "px-3 py-0.5 rounded-full flex items-center justify-center w-max")}>{user.review}</span></TableCell>
                    <TableCell>{user.role}</TableCell>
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




        {/* Email Review */}
        <div className='bg-black/20 rounded-lg'></div>
      </div>
    </div>
  )
}

export default EmailCenter
