import React from 'react'
import s from "./Hero.module.sass"
import Container from '../Container/container'
import heroVideo from "../../assets/video/pizza.mp4";
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const {t} = useTranslation()
  return (
   <section className={s.hero}>
    <video className={s.video} autoPlay muted loop  src={heroVideo}></video>
    <Container>
        <div className={s.wrap}>
          <h1 className={s.title}>{t("text")}</h1>
         <Link  to="./pizzas" className={s.btn}>View Pizza Menu</Link>
        </div>
    </Container>
   </section>
  )
}

export default Hero