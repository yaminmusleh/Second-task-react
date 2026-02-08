import React, { useEffect, useState } from "react";
import '../homepage/Home.css'
export default function Home() {
  const [cards, setCard] = useState([]);
  const [doLoader, setLoaderstate] = useState(true);
  const [error_occured, setError] = useState("");
  const getDummy = async () => {
    try {
      const response = await fetch(`https://dummyjson.com/products`);
      const data = await response.json();
      setCard(data.products);
      console.log(data.products);
    } catch (error) {
      setError(`${error}`);
    } finally {
      setLoaderstate(false);
    }
  };

  useEffect(() => {
    getDummy();
  }, []);

  if (doLoader) {
    return <h2>Please Wait...</h2>;
  }
  if(error_occured){
    return <h2>Error occured here {error_occured}</h2>
  }
  return (
    <section className="cards py-5">
      <div className="container">
        <div className="row gap-4 d-flex justify-content-center">
          {cards.map((card) => {
            return (
              <div className="card" style={{ width: "18rem" }}>
                <img src={card.thumbnail} className="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">{card.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
