'use client';
import { useContext } from "react";
import { ProductContext } from "@/contexts/ProductContext";



export default function SingleProduct({ id }) {
    const { findProductById } = useContext(ProductContext);


    const product = findProductById(id);

    return product && (
        <div>
            <h2 className="text-center my-10 text-5xl md:text-6xl font-extrabold font-[LiberationSerif] text-gray-800 leading-tight drop-shadow-md">
                {product.title}
            </h2>

            <div className=" flex items-center gap-20 w-[1200px] mx-auto my-[60px]">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-[400px] rounded-2xl shadow-2xl p-4 object-cover transition-transform duration-300 hover:scale-105 hover:shadow-3xl"
                />

                <div>

                    <table className="min-w-full border border-gray-200 rounded-xl shadow-md overflow-hidden mb-5">
                        <tbody>
                            <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200">
                                <th className="text-left px-5 py-3 bg-gray-100 font-medium text-base sm:text-lg">Category:</th>
                                <td className="px-5 py-3 text-base sm:text-lg">{product.category}</td>
                            </tr>
                            <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200">
                                <th className="text-left px-5 py-3 bg-gray-100 font-medium text-base sm:text-lg">Description:</th>
                                <td className="px-5 py-3 text-base sm:text-lg">{product.description}</td>
                            </tr>
                             <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200">
                                <td className="text-left px-5 py-3 bg-gray-100 font-medium text-base sm:text-lg">Article:</td>
                                <td className="px-5 py-3 text-base sm:text-lg">{product.id}</td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors duration-200">
                                <th className="text-left px-5 py-3 bg-gray-100 font-medium text-base sm:text-lg">Price:</th>
                                <td className="px-5 py-3 font-semibold text-base sm:text-lg text-[#B51EE4]">
                                    ${product.price.toFixed(2)}
                                </td>
                            </tr>
                        </tbody>
                    </table>


                    <button

                        className="flex-1 flex items-center justify-center bg-green-500 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300  hover:bg-green-600 hover:scale-105 hover:shadow-lg gap-2"
                    >
                        🛒 Add to cart
                    </button>
                </div>
            </div>
        </div>
    )
}
