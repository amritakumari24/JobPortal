import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover"
import { Button } from "../ui/button"
import { Avatar, AvatarImage } from "../ui/avatar"

const Navbar = () => {
  return (
    <>
      <div className="bg-white">
        <div className="flex intems-center justify-between mx-auto max-w-7xl h-16">
          <div>
            <h1 className="text-2xl font-bold">
              Job<span className="text-[#F83002]">Portal</span>
            </h1>
          </div>

          <div className="flex items-center gap-12">
            <ul className="flex font-medium items-center gap-5">
              <li>Home</li>
              <li>Jobs</li>
              <li>Browse</li>
              {/* <li> <Link>Home</Link></li>
     <li> <Link>Job</Link></li> 
     <li> <Link>Browse</Link></li> */}
            </ul>

<Popover>
  <PopoverTrigger render={<Button  aria-label="Open profile menu" />}>
    <Avatar className="cursor-pointer">
      <AvatarImage
        src="https://github.com/shadcn.png"
        alt="@shadcn"
  
      />
    </Avatar>
  </PopoverTrigger>

  <PopoverContent className="w-80">
   
    <div className="flex gap-2 space-y-2">
 <Avatar className="cursor-pointer">
      <AvatarImage
        src="https://github.com/shadcn.png"
        alt="@shadcn"/>
    </Avatar>
    <div>
       <h4 className="font-medium">Amrita kumari  </h4>
      <p className="text-sm text-muted-foreground">
  I'm future developer
</p>
    </div>
   
    </div>
    
     <div className="flex flex-col gap-3 text-gray-600">
      <Button variant="link">View profile</Button>
       <Button variant="link">Logout</Button>
    </div>
  </PopoverContent>
</Popover>

            
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
