'use client';
import { CartContext } from "@/contexts/CartContext";
import { useContext } from "react";
import Link from "next/link";

export default function ProductItem({ product }) {
    const { add } = useContext(CartContext);

    return (
        
        <div className="w-[300px] max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <div className=" h-[200px] flex justify-center p-1">
                <img src={product.image} alt="" className=" w-full1 h-full" />
            </div>

            <div className=" p-3">
                <h2 className=" font-bold font-[Ubuntu] italic text-[18px]">
                    {product.title.slice(0, 25)}...
                </h2>

                <p className=" font-bold text-[#B51EE4]">${product.price}</p>
            </div>

            <div className=" p-3">
                <div className="flex gap-4 p-3">
                    <button
                        onClick={() => add(product)}
                        className="flex-1 flex items-center justify-center bg-green-500 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300 hover:bg-green-600 hover:scale-105 hover:shadow-lg gap-2"
                    >
                        🛒 Add to cart
                    </button>

                    <Link
                        href={`/product/${product.id}`}
                        className="flex-1 flex items-center justify-center bg-gradient-to-r from-[#B51EE4] to-[#6d048d] text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                        View details
                    </Link>
                </div>


            </div>
        </div>
    )
}
