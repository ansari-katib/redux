import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { selectedProduct, removeSelectedProduct } from '../redux/actions/shopping-list'

const ProductDetail = () => {

    const product = useSelector((state) => state.singleProduct);
    const { title, category, description, id, image, price, rating } = product;

    console.log("prouct: ", product);

    const { productId } = useParams();
    console.log("id : ", productId)

    const dispatch = useDispatch();

    const fetchDataById = async () => {
        const response = await axios.get(`https://fakestoreapi.com/products/${productId}`)
            .catch((error) => {
                console.log("error : ", error);
            })
        dispatch(selectedProduct(response.data));
    }

    useEffect(() => {
        if (productId && productId !== "") fetchDataById();
        return () => {
            dispatch(removeSelectedProduct());
        }
    }, [productId]);


    return (
        <div className='ui grid contianer' style={{ marginTop: "50px" }}>

            {Object.keys(product).length === 0
                ? (
                    <div className='center'>...Loading</div>
                ) : (
                    <div className='ui two column stackable center aligned grid'>
                        <div className='ui vertical divider'>AND</div>
                        <div className='middle aligned row'>
                            <div className='column lp'>
                                <img className='ui fluid' src={image} />
                            </div>
                            <div className='column'>
                                <h1 className="ui header">{title}</h1>

                                <h2>
                                    <a className="ui teal tag label">${price}</a>
                                </h2>

                                <h3>
                                    <a className="ui brown block header">{category}</a>
                                </h3>

                                <p>{description}</p>

                                <div className="ui vertical animated button primary" tabIndex="0">
                                    <div className="hidden content">
                                        <i className="shop icon"></i>
                                    </div>
                                    <div className="visible content">Add to Cart</div>
                                </div>
                            </div>

                        </div>

                    </div>
                )
            }
        </div>
    )
}

export default ProductDetail
