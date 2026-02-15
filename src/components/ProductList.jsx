import { useState } from 'react';
const ProductList = ({ SelectedCategory }) => {

    const [query, setquery] = useState("");
    const [sortOption, setSortOption] = useState("");

    const products = [
        {
            id: 1,
            name: 'Laptop',
            price: 68500,
            category: 'Electronics',
            rating: 4,
            image: 'https://www.designinfo.in/wp-content/uploads/2023/10/HP-Laptop-15-12th-Gen-i5-1235U-485x485.webp',
        },



        {
            id: 2,
            name: 'Washing Machine',
            price: 25000,
            category: 'Electronics',
            rating: 4,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeWCWyt7s7143ZhOBqT5k6tAYODGIoUmtt3w&s',
        },

        {
            id: 3,
            name: 'Wardrobe',
            price: 35000,
            category: 'Furniture',
            rating: 5,
            image: 'https://www.decorpot.com/images/345300553how-to-select-the-perfect-wardrobe-materials-for-home.jpg',
        },

        {
            id: 4,
            name: 'Sofa',
            price: 48300,
            category: 'Furniture',
            rating: 5,
            image: 'https://www.estre.in/cdn/shop/files/2_c32d5f1a-ea18-4ef7-90bc-e96f0a58366a.jpg?v=1743762907',
        },

        {
            id: 5,
            name: 'Saree',
            price: 8999,
            category: 'Clothes',
            rating: 4,
            image: 'https://chitrageek.com/wp-content/uploads/2025/06/f844d145-9e93-4c7d-b7f2-7d9dd1eb87c4-1-1024x683.webp',
        },
        {
            id: 6,
            name: 'Suits',
            price: 12999,
            category: 'Clothes',
            rating: 5,
            image: 'https://www.bagteshfashion.com/public/storage/uploads/images/product/product_image/MSU296.jpg',
        },


    ];


    const filteredProducts = products.filter((product) => SelectedCategory === "All" || product.category === SelectedCategory)

        .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))

        .sort((a, b) => {
            if (sortOption === "priceLowHigh") return a.price - b.price;
            if (sortOption === "priceHighLow") return b.price - a.price;
            if (sortOption === "ratingHighLow") return b.rating - a.rating;
            return 0;
        });




    return (

        <>
            {/* search product */}
            <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setquery(e.target.value)}
                className="border p-2 m-4 w-80 rounded" />


            {/* sorting  */}

            <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border p-2 m-4 rounded"
            >
                <option value="">Sort By</option>
                <option value="priceLowHigh">Price: Low → High</option>
                <option value="priceHighLow">Price: High → Low</option>
                <option value="ratingHighLow">Rating: High → Low</option>
            </select>


            {/* display prouduct */}

            <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4   mt-5 gap-4 mx-4  '>

                {filteredProducts.map((product) => {

                    return (

                        <div key={product.id} className='bg-stone-200 border-3 border-gray-500  rounded-xl shadow-2xl   text-center  flex flex-col w-full p-2'>
                            <img src={product.image} alt="" className="rounded-xl h-60  shadow-xl" />
                            <h1 className=' text-2xl  font-bold mt-2 '>{product.name}</h1>
                            <h2 className=' text-xl  font-bold'>{product.price}</h2>
                            <p className=' text-xl '>{product.category}</p>
                            <p className=' text-xl '>rating {product.rating} *</p>
                            <button onClick={() => { console.log(product.name) }} className='bg-gray-500  rounded-2xl text-white font-bold p-2'>Add To Cart</button>

                        </div>
                    )

                })}

            </div>
        </>
    )
}

export default ProductList;