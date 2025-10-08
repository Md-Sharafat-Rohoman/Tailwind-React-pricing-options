
import { useState } from 'react';
import Link from '../Link/Link';
import { CiMenuBurger } from 'react-icons/ci';
import { IoCloseCircleOutline } from 'react-icons/io5';






const navigationData = [
    { id: 1, name: "Home", path: "/home" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Contact", path: "/contact" }
];

const links = navigationData.map(route => <Link route={route} key={route.id}></Link>)


const Navbar = () => {
    const [open, setOpen] = useState(false);



    return (
        <nav className='flex justify-between items-center px-10'>

            <span className='flex gap-2 items-center' onClick={() => setOpen(!open)}>

                {
                        open ? <IoCloseCircleOutline className='md:hidden'/> : <CiMenuBurger className='md:hidden'/>
                }
                <ul className={`md:hidden duration-1000
                    absolute 
                    ${open ? 'top-16' : 'top-[-200px]'}
                    bg-amber-200
                     `}>
                    {
                        links
                    }
                </ul>
                
                <h3>My Navbar</h3>
            </span>

            <ul className='hidden md:flex gap-5'>
                {
                    links
                }
            </ul>
            <button>Sign In</button>
        </nav>
    );
};

export default Navbar;