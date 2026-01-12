import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://backend-sqn8.onrender.com/api/v1/products/${id}`)
      .then(res => setProduct(res.data.product));
  }, [id]);

  if (!product) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img src={product.productImage} className="img-fluid" />
        </div>

        <div className="col-md-6">
          <h2>{product.productName}</h2>
          <h4>${product.productPrice}</h4>
          <p>{product.productDescription}</p>

          <button className="btn btn-dark w-100">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
