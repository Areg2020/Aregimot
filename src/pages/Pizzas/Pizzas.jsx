import React, { useEffect, useState } from 'react'
import s from "./Pizzas.module.sass"
import Card from '../../components/Card/Card'
import Container from '../../components/Container/container'

const Pizzas = () => {

  const [pizzas, setPizzas] = useState([])
  useEffect(()=> {
    const getPizzas = async() => {
      await fetch("http://localhost:8800/pizzas")
      .then(res => res.json())
      .then(data=> setPizzas(data))
    }
    getPizzas()
  },[])

  return (
    <div className={s.pizzas}>
        <Container>
            <div className={s.wrap}>
             <div className={s.list}>
              {
                pizzas[0] && pizzas.map((p, i) => <Card key={i} pizzas={p}/>)
              }
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Pizzas