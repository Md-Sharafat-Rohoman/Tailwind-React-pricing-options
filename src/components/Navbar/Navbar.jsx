import React from 'react';
import Link from '../Link/Link';


const navigationData = [
    { id: 1, name: "Home", path: "/home" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Services", path: "/services" },
    { id: 4, name: "Contact", path: "/contact" }
];


const Navbar = () => {
    return (
        <nav>
            <ul className='flex justify-center gap-5'>
                {
                    navigationData.map(route => <Link route={route} key={route.id}></Link>)
                }
            </ul>
        </nav>
    );
};

export default Navbar;