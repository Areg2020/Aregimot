import React, { useEffect, useState } from "react";
import s from "./Details.module.sass";
import { useParams } from "react-router";
import Container from "../../components/Container/container";

const Details = () => {
  const [pizza, setPizza] = useState({});
  const { id } = useParams();
  const { name, glass, img, ice, garnish, method, ingredients } = pizza;
  useEffect(() => {
    const getPizza = async () => {
      await fetch(`http://localhost:8800/pizzas/${id}`)
        .then((res) => res.json())
        .then((data) => setPizza(data));
    };
    getPizza();
  }, []);
  return (
    <div className={s.details}>
      <Container>
        <div className={s.wrap}>
          <div className={s.img}>
            <img src={img} alt="" />
          </div>
          <div className={s.info}>
            <h2 className={s.title}>{name}</h2>
            <ul className={s.desc}>
              {ingredients && Object.entries(ingredients).map((ing) => {
                const [ k, v ] = ing;
                return (
                  <li className={s.item}>
                    <div className={s.key}>{k}</div>
                    <div className={s.value}>{v}</div>
                  </li>
                );
              })}
           
              <li className={s.item}>
                <div className={s.key}>Method</div>
                <div className={s.value}>Shake</div>
              </li>
              <li className={s.item}>
                <div className={s.key}>Ice</div>
                <div className={s.value}>{ice}</div>
              </li>
              <li className={s.item}>
                <div className={s.key}>Glass</div>
                <div className={s.value}>{glass}</div>
              </li>
              <li className={s.item}>
                <div className={s.key}>Garnish</div>
                <div className={s.value}>{garnish}</div>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Details;