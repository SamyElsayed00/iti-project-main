import React, { useContext } from "react";
import "./Cart.css";
import { cartcontext } from "../../context/Cartcontext";
import { Link } from "react-router-dom"; 

export default function Cart() {
  const { cart, deletepro, plus, minus } = useContext(cartcontext);

  let total = 0;
  console.log(cart);
  
  return (
    <div className="Cart container my-5">
      <div className="row gy-3 d-flex justify-content-center">
        {cart.length > 0 ? (
          <>
            {cart.map((value, index) => {
              total += value.price * value.amount;
              return (
                <div className="col-12" key={index}>
                  <div className="pro py-3 d-flex align-items-center justify-content-around rounded bg-white">
                    <img
                      src={value.img || value.image || value.thumbnail}
                      style={{ width: "80px" }}
                      alt=""
                    />
                    <b className="fs-5 text-dark">
                      {value.title?.split(" ").slice(0, 2).join(" ")}
                    </b>
                    <div>
                      <p className="text-dark">Price: ${value.price}</p>
                      <p className="text-success fw-bold">
                        Total: ${(value.price * value.amount).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <button
                        className="btn btn-dark btn-sm"
                        onClick={() => plus(value)}
                      >
                        +
                      </button>
                      <span className="mx-2 fs-5 text-dark">
                        {value.amount}
                      </span>
                      <button
                        className="btn btn-dark btn-sm"
                        onClick={() => minus(value)}
                      >
                        -
                      </button>
                    </div>
                    <button
                      className="btn btn-danger"
                      onClick={() => deletepro(value, index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            {/* ___ Samy Additions ___*/}
            
            {/* Total + Buy Button */}
            <div className="col-8">
              <div className="total py-4 d-flex align-items-center justify-content-around rounded bg-white">
                <b className="fs-4 text-dark">Total</b>
                <b className="fs-4 text-dark">${total.toFixed(2)}</b>
              </div>

              {/* Buy Now Button */}
              <div className="text-center mt-4">
                <Link
                  to="/checkout"
                  className="btn px-4 py-2"
                  style={{
                    backgroundColor: "#cece2b",
                    color: "#000",
                    fontWeight: "bold",
                  }}
                >
                  Buy Now
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div className="text-danger text-center fs-1 fw-bold my-5">
            <p>There are no products</p>
          </div>
        )}
      </div>
    </div>
  );
}
