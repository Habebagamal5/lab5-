import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Slider from "react-slick";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="p-6">
      <h1>{product.title}</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ width: "400px" }}>
          <Slider {...settings}>
            {product.images.map((img, i) => (
              <div key={i}>
                <img
                  src={img}
                  alt={product.title}
                  style={{ width: "100%", borderRadius: "10px" }}
                />
              </div>
            ))}
          </Slider>
        </div>
        <div>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Brand: {product.brand}</p>
          <p>Category: {product.category}</p>
          <p>Rating: ⭐ {product.rating}</p>
          <p>Stock: {product.stock}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
