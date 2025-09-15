import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'

const ProductCard = () => {


    const products = useSelector((state) => state.allProducts.products);

    const ListItems = products.map((product) => {
        const { title, category, description, id, image, price, rating } = product;
        return (
            <div key={id} className="four wide computer eight wide tablet ten wide mobile column">
                <Link to={`/product/${id}`}>
                    <div className='ui link cards'>
                        <div className="card">
                            <div className="image">
                                <img style={{ height: "200px", width: "100%", objectFit: "contain" }} src={image} alt={title} />
                            </div>
                            <div className="content">
                                <div className="header">{title}</div>
                                <div className="meta price">${price}</div>
                                <div className="meta">{category}</div>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>

        )
    })

    return (
        <div className='ui container'>
            <div className="ui stackable doubling centered grid">
                <div className="row cnetered">
                    {ListItems}
                </div>
            </div>
        </div>

    )
}

export default ProductCard
