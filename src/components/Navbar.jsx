

const Navbar = () => {
    return (
        <nav className=' flex justify-between   bg-stone-700 shadow-md px-20  py-5'>
            <h1 className='text-4xl text-white font-extrabold '>PRODUCT LISTING</h1>
            <img className=' h-12 w-50' src="https://imageio.forbes.com/specials-images/imageserve/67193b0ef3bf23fc10f81105/eBay-is-one-of-the-largest-e-commerce-sites-in-the-world-/0x0.jpg?format=jpg&width=480" alt="" />
            <img className="flex lg:hidden h-12 text-white" src="hambur.svg" alt="" />
            <ul className=' font-bold text-white  text-xl   gap-10 hidden lg:flex '>

                <li>Search</li>
                <li>Filter</li>
                <li>Sort</li>

            </ul>
        </nav>
    )
}

export default Navbar;