import React from 'react'
import s from "./Card.module.sass"
import { Link } from 'react-router';

const Card = ({pizzas}) => {
  const {id, name , img} = pizzas;
  return (

    <Link to={`/Details/${id}`} className={s.card}>
        <div className={s.img}>
          <img src={img} alt="pizzas" />
        </div>
        <div className={s.info}></div>
        <div className={s.name}>{name}</div>
        <div className={s.price}>2500<span className={s.currency}>&#1423;</span></div>
    </Link>
  )
}

export default Card