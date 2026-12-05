import { useState } from "react";
import "./App.css";

export default function App() {
  const [products] = useState([
    {
      id: 101,
      title: "Philosophy",
      price: 24,
      picture: "https://images.booksense.com/images/046/847/9780593847046.jpg",
    },
    {
      id: 102,
      title: "Psychology",
      price: 28,
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHkZ6S8vXlctY2_bDqREhQTy0mGLcqEg7tbG1is_zRieTLhQW_xRmsaVo&s=10",
    },
    {
      id: 103,
      title: "Politics",
      price: 41,
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzHNsoZhCTMyn8hx3NrjEvwQgcKQ5FDJ4xCb_Kne9BJhtFduoscyl-63NH&s=10",
    },
    {
      id: 104,
      title: "Biology",
      price: 18,
      picture:
        "https://m.media-amazon.com/images/I/81+CjBVdm8L._UF350,350_QL50_.jpg",
    },
    {
      id: 105,
      title: "Science",
      price: 42,
      picture:
        "https://booksandyou.in/cdn/shop/files/TheScienceBook_1.webp?v=1732795757&width=416",
    },
    {
      id: 106,
      title: "Ecology",
      price: 15,
      picture:
        "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1540953468i/41123122.jpg",
    },
    {
      id: 107,
      title: "Design",
      price: 14,
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWvlQp4hIueEKV0VdR9XrA33xioBX6_uTdJHsUsPpatFj7gof4i8YiVI0&s=10",
    },
    {
      id: 108,
      title: "Medicine",
      price: 26,
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsckhJ6bYK9kZf83NpQypBbv9MIX2TCYiAQXikG_DGGszRHkE-61QKBMGB&s=10",
    },
    {
      id: 109,
      title: "Astronomy",
      price: 77,
      picture:
        "https://cdn1.fahasa.com/media/catalog/product/i/m/image_180164_1_43_1_57_1_4_1_2_1_210_1_29_1_98_1_25_1_21_1_5_1_3_1_18_1_18_1_45_1_26_1_32_1_14_1_2931.jpg",
    },
  ]);

  const [basket, setBasket] = useState([]);

  const handleMove = (prod) => {
    // immutability
    setBasket((prevBasket) => {
      const existingProduct = prevBasket.find((item) => item.id === prod.id);

      if (existingProduct) {
        return prevBasket.map((item) =>
          item.id === prod.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...basket, { ...prod, quantity: 1 }];
    });
    // setBasket([...basket, { ...prod, quantity: 1 }])
  };
  const handleIncrement = (id) => {
    const items = [...basket];
    const found = items.find((item) => item.id == id);
    if (found) {
      found.quantity++;
    }
    setBasket(items);
    // setBasket(
    //   basket.map(item => item.id != id
    //     ? item
    //     : { ...item, quantity: item.quantity + 1 })
    // )
  };
  const handleDecrement = (id) => {
    setBasket((prevBasket) =>
      prevBasket
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const remove = (id) => {
    setBasket((prevBasket) => prevBasket.filter((item) => item.id !== id));
  };
  return (
    <div className="container-fluid px-5">
      <h1 className="display-1">Shop</h1>
      <div className="row">
        <div className="col-md-8">
          <h2>Products</h2>
          <div className="row">
            {products.map((product) => (
              <div key={product.id} className="col-md-4 my-2">
                <img
                  className="img-thumbnail img-fixed"
                  src={product.picture}
                />
                <p className="h5">{product.title}</p>
                <p>{product.price} USD</p>
                <button
                  onClick={() => handleMove(product)}
                  className="btn btn-outline-dark btn-lg"
                >
                  Move
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="col-md-4">
          <h2>Basket</h2>
          {basket.length > 0 ? (
            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th>title</th>
                  <th>price</th>
                  <th>quantity</th>
                  <th>subtotal</th>
                  <th>actions</th>
                </tr>
              </thead>
              <tbody>
                {basket.map((item) => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.price} USD</td>
                    <td>{item.quantity}</td>
                    <td>{item.quantity * item.price} USD</td>
                    <td>
                      <button
                        onClick={() => handleIncrement(item.id)}
                        className="btn btn-sm btn-outline-success mx-1"
                      >
                        +
                      </button>
                      <button
                        className="btn btn-sm btn-outline-dark mx-1"
                        onClick={() => handleDecrement(item.id)}
                      >
                        -
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger mx-1"
                        onClick={() => remove(item.id)}
                      >
                        x
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="alert alert-danger">Basket is empty!!!</p>
          )}
        </div>
      </div>
    </div>
  );
}
