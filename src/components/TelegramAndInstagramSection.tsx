"use client";
import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Animate from "@/components/Animate";

const TelegramAndInstagramSection = () => {
    // const [loadingTelegram, setLoadingTelegram] = useState<boolean>(false);
    // setTimeout(() => setLoadingTelegram(true), 1000);
  return (
    <>
    {/* {loadingTelegram ? ( 
    <> */}
    <div className="telegram section-padding relative bg-[#3AABE3]">
            <img src="/assets/images/telegramcard.png" alt="telegram card plane" className="absolute right-[8%] w-[90px] md:w-[140px] lg:w-[160px] xl:w-[200px] 2xl:w-[230px]" />
            <div className="w-full flex flex-col items-center justify-center">
            <div className="w-[60px] h-[60px] md:w-[75px] md:h-[75px] lg:w-[85px] lg:h-[85px] xl:w-[100px] xl:h-[100px] 2xl:w-[130px] 2xl:h-[130px] mb-4">
                <motion.div
                  className="card-container"
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.8 }}
                >
                  <motion.div
                    className="card"
                    variants={{
                      offscreen: {
                        y: 50,
                      },
                      onscreen: {
                        y: 1,
                        transition: {
                          duration: 1,
                        },
                      },
                    }}
                  >
                    <Link
                      target="_blank"
                      href={"https://t.me/WuhanLabExpress"}
                    >
                      <img className="gif-icon"
                        alt="onlyfans icon"
                        src="/assets/images/telegramicon.gif"
                      />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
              <motion.div
                className="card-container"
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.8 }}
              >
                <motion.div
                  className="card"
                  variants={{
                    offscreen: {
                      y: 50,
                    },
                    onscreen: {
                      y: 1,
                      transition: {
                        duration: 1,
                      },
                    },
                  }}
                >
                  <h2 className="mb-[10px]  font-extrabold text-white text-[13px] md:text-[18px] lg:text-[24px] xl:text-[30px] 2xl:text-[51px] text-center">
                  TELEGRAM CHANNEL
                  </h2>
                </motion.div>
              </motion.div>
            </div>
            <div className="flex sm:flex-wrap md:flex-wrap w-full gap-4 p-4 font-medium lg:items-center xl:items-center 2xl:items-center 2xl:mt-[40px]">
              <div className="img flex items-center justify-center 2xl:justify-end 2xl:mr-4 w-full lg:w-[50%] 2xl:w-[40%]">
              <motion.div
                  className="card-container"
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.8 }}
                >
                  {/* <motion.div
                    className="card"
                    variants={{
                      offscreen: {
                        y: 50,
                      },
                      onscreen: {
                        y: 1,
                        transition: {
                          duration: 1,
                        },
                      },
                    }}
                  > */}
                  <Animate>
                    <Link
                      target="_blank"
                      href={"https://t.me/WuhanLabExpress"}
                    >
                     <img src="/assets/images/teleimg.png" alt="teleimg" className="xl:w-[80%]" />
                    </Link>
                    </Animate>
                  {/* </motion.div> */}
                </motion.div>
              </div>
              <div className="points w-full font-bold  text-white lg:ml-5 md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[32px] lg:w-[50%] 2xl:w-[60%] xl:ml-7 2xl:ml-10">
              <motion.div
                  className="card-container"
                  initial="offscreen"
                  whileInView="onscreen"
                  viewport={{ once: true, amount: 0.8 }}
                >
                  <motion.div
                    className="card"
                    variants={{
                      offscreen: {
                        y: 50,
                      },
                      onscreen: {
                        y: 1,
                        transition: {
                          duration: 1,
                        },
                      },
                    }}
                  >
                    <ul className="list-disc ">
                  <li>VIDEO PRODUCT REVIEWS – DETAILS AND COMMENTARY</li>
                  <li>ANNOUNCEMENTS OF PRODUCT DROP DATES</li>
                  <li>EXCLUSIVE BRANDS</li>
                  <li>EXCLUSIVE OFFERS</li>
                  <li>DEALS</li>
                  <li>DIRECT CONTACT WITH US</li>
                  <li>WUHAN LAB BRANDED FUN ITEMS – FREE WITH DELIVERY ORDER</li>
                </ul>
                <ul className="list-disc ml-[4%]">
                  <li>FAUCI BUMPER STICKER</li>
                  <li>PROPERTY OF WUHAN LAB FACE MASK</li>
                  <li>AND MORE</li>
                </ul>
                  </motion.div>
                </motion.div>
                
              </div>
            </div>
          </div>
          {/* </> ) : null} */}
    </>
  )
}

export default TelegramAndInstagramSection