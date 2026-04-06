import React from "react";
import HeroImage from "../../assets/hero2.png";
import { SlideUp } from "../../utility/animation";
import { motion } from "framer-motion";
import { BiHeart } from "react-icons/bi";

const Hero = () => {
  return (
    <section>
      <div className="bg-brandWhite rounded-3xl container grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[650px]">
        {/* Text section */}
        <div className="flex flex-col justify-center xl:pr-40">
          <div className="mt-24 mb-10 md:mt-0 md:mb-0 space-y-6 text-center md:text-left">
            <motion.h1
              variants={SlideUp(0.5)}
              whileInView={"animate"}
              initial="initial"
              className="text-5xl font-bold text-pink-500 whitespace-nowrap"
            >
              <div className="flex flex-col items-center ">
                <span >Văn Huy</span>
                <BiHeart />
                <span > Huyền Thương</span>
              </div>
            </motion.h1>
            <motion.p
              variants={SlideUp(0.4)}
              whileInView={"animate"}
              initial="initial"
              className="text-lg text-gray-400 mt-4 "
            >
            </motion.p>
          </div>
        </div>

        {/* Image section */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center"
        >
          <img src={HeroImage} alt="" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
