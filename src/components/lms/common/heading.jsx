import { Bell, User2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarTrigger } from "@/components/ui/sidebar"

const Heading = ({ title = "Title", username = "Oluwafemi" }) => {
  return (
    <div className=" flex justify-between items-center w-full">
      <div className="flex items-center gap-2">
        <SidebarTrigger/>
        <h1 className="font-semibold text-lg">{title}</h1>
      </div>
      <div className="flex items-center gap-5">

        <Sheet>
          <SheetTrigger render={<Button variant="outline"><Bell /></Button>} />
          <SheetContent showCloseButton={false}>
            <SheetHeader>
              <h4>Notifications</h4>
              <Tabs defaultValue="account" className="w-100">
                <TabsList className={"bg-transparent space-x-2"}>
                  <TabsTrigger value="recent" className={"text-xs"} >Recent</TabsTrigger>
                  <TabsTrigger value="read" className={"text-xs"}>Read</TabsTrigger>
                  <TabsTrigger value="unread" className={"text-xs"}>Unread</TabsTrigger>
                </TabsList>
                <TabsContent value="recent" className={"text-sm text-muted-foreground"}>
                  <ul className="space-y-2 w-85 overflow-hidden mt-5">
                    {
                      [1, 2, 3, 4].map((message, index) => (
                        <li key={index} className="border rounded-md bg-muted-foreground/5 p-2">{message} Message</li>
                      ))
                    }
                  </ul>
                </TabsContent>
                <TabsContent value="read" className={"text-sm text-muted-foreground"}>
                  <ul className="space-y-2 w-85 overflow-hidden mt-5">
                    {
                      [1].map((message, index) => (
                        <li key={index} className="border rounded-md bg-muted-foreground/5 p-2">{message} Message</li>
                      ))
                    }
                  </ul>
                </TabsContent>
                <TabsContent value="unread" className={"text-sm text-muted-foreground"}>
                  <ul className="space-y-2 w-85 overflow-hidden mt-5">
                    {
                      [1, 2].map((message, index) => (
                        <li key={index} className="border rounded-md bg-muted-foreground/5 p-2">{message} Message</li>
                      ))
                    }
                  </ul>
                </TabsContent>

              </Tabs>
            </SheetHeader>
          </SheetContent>
        </Sheet>


        <div >
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              <div className="w-10 h-10 flex justify-center items-center shadow rounded-full">
                <User2 />
              </div>
              <h2 className="text-xs font-semibold">{username}</h2>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Profile</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem className={"text-red-500!"}>Logout</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}

export default Heading
