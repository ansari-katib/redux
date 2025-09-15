import React, { useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setProduct } from '../redux/actions/shopping-list';

const ProductList = () => {

    const products = useSelector((state) => state.allProducts.products);

    const dispatch = useDispatch();

    const fetchData = async () => {
        const response = await axios.get("https://fakestoreapi.com/products")
            .catch((error) => {
                console.log(error);
            })

        dispatch(setProduct(response.data));
    }

    useEffect(() => {
        if(products) fetchData();
    }, []);

    console.log("Products: ", products);


    return (
        <div className='' style={{ marginTop: '100px' }}>
            <ProductCard />
        </div>

    )
}

export default ProductList


