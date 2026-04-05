import React from "react";
import Card from "./CardComp.jsx";
import Icon1 from "../../assets/icon1.png";
import Icon2 from "../../assets/icon2.png";
import Icon3 from "../../assets/icon3.png";
import { motion } from "framer-motion";
import HeroImage from "../../assets/hero.png";
import { SlideLeft, SlideRight } from "../../utility/animation";

const HowItHelps = () => {
  return (
    <section className="overflow-x-hidden">
      <div className="container py-12 my-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-5">
              <motion.div
                variants={SlideRight(0.2)}
                whileInView={"animate"}
                initial="initial"
              >
                <img src={Icon1} alt="" />
              </motion.div>
              <motion.div
                variants={SlideRight(0.4)}
                whileInView={"animate"}
                initial="initial"
              >
                <img src={Icon2} alt="" />
              </motion.div>
              <motion.div
                variants={SlideRight(0.4)}
                whileInView={"animate"}
                initial="initial"
              >
                <img src={Icon3} alt="" />
              </motion.div>
            </div>
          </div>
          <motion.div
            variants={SlideLeft(0.8)}
            whileInView={"animate"}
            initial="initial"
            className="flex flex-col xl:justify-center xl:pr-14"
          >
            <p className="text-xl text-gray-600 mt-4">
              Một mái nhà, một người thương <br />
              Một đời giản dị, thế là đủ vui
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItHelps;
