import { GiHamburgerMenu } from "react-icons/gi";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";


function Navbar() {
  const [nav, setNav] = useState(false)


  function openNav () {
    setNav(!nav)
  }
 

  

  
  return (
    <div>
      <nav className="h-18 flex gap-2 overflow-x-hidden justify-between items-center px-4">
      {/*left section */}
      <div className="flex gap-2 items-center ">
        {nav? <IoMdClose size={35} onClick={openNav} /> : <GiHamburgerMenu onClick={openNav} size={35} className="md:hidden " />}
        
        <p className="uppercase text-3xl font-extrabold ">shop.co</p>

        <ul className="hidden text-[.8rem] font-semibold md:flex gap-4">
          <li className="">Home</li>
          <div className="flex items-center">
            <li className="">Shop</li>
            <MdKeyboardArrowDown />
          </div>
          <li className="">On Sale</li>
          <li className="">Browse</li>
          <li className="">Feedbacks</li>
        </ul>
        

        
      </div>

      {/* middle section */}
      <div className="flex-1 flex h-full p-3 w-full ">
         <IoSearch size={28} className="hidden p-1 h-full rounded-tl-4xl rounded-bl-4xl bg-gray-200 md:block " />
        <input placeholder="search for items" className=" w-full p-1 hidden md:block bg-gray-200 rounded-tr-4xl rounded-br-4xl h-full " type="text" />
      </div>

      {/* right section */}
      <div className="flex items-center gap-3 ">
        <IoSearch size={30} className="md:hidden " />
        <FiShoppingCart size={25} />
        <FaRegUserCircle size={25} />
      </div>
    </nav>


        {/** dropdown */}
        <ul className={ nav ? "flex w-full pl-6 flex-col text-[1.1rem] font-semibold " : "hidden"}>
          <li className="py-4 border-b border-gray-300">Home</li>
          <div className="py-4 border-b border-gray-300 flex items-center">
            <li className="">Shop</li>
            <MdKeyboardArrowDown />
          </div>
          <li className="py-4 border-b border-gray-300">On Sale</li>
          <li className="py-4 border-b border-gray-300">Browse</li>
          <li className="py-4 border-b border-gray-300">Feedbacks</li>
        </ul>


    
    </div>
    
  );
}

export default Navbar;
