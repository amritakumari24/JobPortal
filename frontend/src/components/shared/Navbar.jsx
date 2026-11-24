import { Popover } from "@base-ui/react";
import React from "react";

import {
  Popover,
  PopoverContent,
 
  PopoverTrigger,
} from "../ui/popover"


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

          <div>
            <ul className="flex font-medium items-center gap-5">
              <li>Home</li>
              <li>Jobs</li>
              <li>Browse</li>
              {/* <li> <Link>Home</Link></li>
     <li> <Link>Job</Link></li> 
     <li> <Link>Browse</Link></li> */}
            </ul>

<Popover>

  <PopoverTrigger render={<Button variant="outline" />}>
    Open Popover
  </PopoverTrigger>

  <PopoverContent>
<h1>hello</h1>
  </PopoverContent>
</Popover>

            
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
