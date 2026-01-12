import React, { useEffect, useState } from "react";
import axios from "axios";
import "../components/product.css";

const Products = ({ openQuickView, search }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://backend-sqn8.onrender.com/api/v1/products");
        setProducts(res.data.products || []);
      } catch (error) {
        console.log("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🔍 Filter products by search text
  const filteredProducts = products.filter((item) =>
    item.productName.toLowerCase().includes((search || "").toLowerCase())
  );

  return (
    <div id="products" className="container my-5">
      <h2 className="fw-bold text-center mb-5">
        MOLLIS-LUXE COLLECTION
      </h2>

      {loading ? (
        <p className="text-center">Loading luxury items...</p>
      ) : (
        <div className="row">
          {filteredProducts.map((item) => (
            <div key={item._id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <div className="product-card">
                <div className="product-image-wrapper">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="img-fluid"
                  />

                  <button
                    className="quick-view-btn"
                    onClick={() => openQuickView(item)}
                  >
                    Quick View
                  </button>
                </div>

                <div className="text-center mt-3">
                  <h6 className="fw-bold">{item.productName}</h6>
                  <p className="text-muted">
                    ${Number(item.productPrice).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <p className="text-center">No matching products found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Products;
