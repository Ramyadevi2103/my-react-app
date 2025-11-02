import { Component } from "react"
import ProductCard from "../ProductCard"

import "./index.css"

class ProductGrid extends Component {
    state = {
        productList: [],
    }

    componentDidMount() {
        this.getProducts()
    }

    getProducts = async () => {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()

        const formattedData = data.map(eachItem => ({
            id: eachItem.id,
            title: eachItem.title,
            price: eachItem.price,
            description: eachItem.description,
            category: eachItem.category,
            image: eachItem.image,
        }))
        this.setState({ productList: formattedData })
    }

    render() {
        const { productList } = this.state
        return (
            <div>
                <div className="content-card">
                    <h1 className="heading">DISCOVER OUR PRODUCTS</h1>
                    <p className="paragraph">
                        Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus <br />
                        scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
                    </p>
                </div>
                <div className="filter-background">
                    <div className="first-card">
                        <h2 className="count">3245 Products</h2>
                        <h1 className="show-option">Show Filters</h1>
                    </div>
                </div>
                    <div className="card-container1">
                        {productList.map(item => (
                            <ProductCard productData={item} key={item.id} />
                        ))}
                    </div>
            </div>
        )
    }
}

export default ProductGrid