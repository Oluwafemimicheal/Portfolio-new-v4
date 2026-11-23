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
    id: "CTF32445",
    issuedBy: "MNG-LEK-002",
    studentId: "STN-WDL-00144",
    issuedDate: "2026-03-21",
    certificateNo: "WDL-34657",
    center: "Lekki",
    courses: "Frontend Development",
    projectLink: "www.justme.com",
    instructorReview: 81,
  },
  {
    id: "CTF32475",
    issuedBy: "MNG-SRL-032",
    studentId: "STN-DNY-00324",
    issuedDate: "2026-09-31",
    certificateNo: "DNY-34667",
    center: "Surulare",
    courses: "Data Analyst",
    projectLink: "www.salestructure.com",
    instructorReview: 90,
  },
  {
    id: "CTF32445",
    issuedBy: "MNG-LEK-002",
    studentId: "STN-WDL-00144",
    issuedDate: "2026-03-21",
    certificateNo: "WDL-34657",
    center: "Lekki",
    courses: "Frontend Development",
    projectLink: "www.justme.com",
    instructorReview: 60,
  },
]

const Certifications = () => {
  return (
    <div className="w-full space-y-5">
      <Heading title="Certifications" />

      <div>
        <Table>
          <TableHeader>
            <TableRow className={"bg-blue-950"}>
              <TableHead className="w-10">S/N</TableHead>
              <TableHead >ID</TableHead>
              <TableHead>IssuedBy</TableHead>
              <TableHead>IssuedDate</TableHead>
              <TableHead>Issued Date</TableHead>
              <TableHead>Certificate No</TableHead>
              <TableHead>Student ID</TableHead>
              <TableHead>Center</TableHead>
              <TableHead>Project Link</TableHead>
              <TableHead>Instructor Review</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell className="font-medium">{user.id}</TableCell>
                <TableCell className="font-medium">{user.issuedBy}</TableCell>
                <TableCell>{user.issuedDate}</TableCell>
                <TableCell>{user.courses}</TableCell>
                <TableCell>{user.certificateNo}</TableCell>
                <TableCell>{user.studentId}</TableCell>
                <TableCell>{user.center}</TableCell>
                <TableCell>{user.projectLink}</TableCell>
                <TableCell>{user.instructorReview}</TableCell>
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

export default Certifications
