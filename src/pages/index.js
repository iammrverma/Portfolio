import TransitionEffect from "@/components/TransitionEffect";
import AnimatedText from "@/components/AnimatedText";
import { LinkArrow } from "@/components/Icons";
import Layout from "@/components/Layout";
import HireMe from "@/components/HireMe";
import FeaturedProject from "@/components/FeaturedProject";
import Image from "next/image";
import Link from "next/link";
import Seo from "@/components/Seo";

import lightBulb from "../../public/images/svgs/miscellaneous_icons_1.svg";
import profilePic from "../../public/images/profile/raj-verma.jpg";


export default function Home() {
  return (
    <>
      <Seo
        title="Raj Verma | Full Stack Developer"
        description="Raj Verma (iammrverma) is a full stack developer building lending and HR platforms with React, Next.js, Node.js, TypeScript and PostgreSQL."
        path="/"
      />
      <TransitionEffect />
      <main className="text-dark w-full dark:text-light">
        <div className="flex items-center w-full min-h-screen">
          <Layout className="pt-0 md:pt-16 sm:pt-8 ">
            {/* <div >DEVELOPMENT MODE</div> */}
            <div className="flex items-center justify-between w-full lg:flex-col">
              <div className="w-1/2 md:w-full">
                <Image
                  src={profilePic}
                  alt="Raj Verma in a navy suit, wearing a medal"
                  className="w-full max-w-sm h-auto mx-auto rounded-3xl lg:hidden md:block md:max-w-[15rem] md:mb-8"
                  priority
                  placeholder="blur"
                  sizes="(max-width: 767px) 240px, 384px"
                />
              </div>
              <div className="w-1/2 flex flex-col items-center self-center lg:w-full lg:text-center">
                <AnimatedText
                  text="Full Stack Developer Building Lending And HR Platforms"
                  className="!text-6xl !text-left xl:!text-5xl lg:!text-center lg:!text-6xl md:!text-5xl sm:!text-3xl"
                ></AnimatedText>
                <p className="my-4 text-base font-medium md:text-sm sm:text-xs">
                  I&apos;m Raj Verma, a software developer at Girdhar Finlease. I
                  build web apps, mobile apps and the APIs behind them with React,
                  Node.js, TypeScript and PostgreSQL.
                </p>
                <div
                  className="flex items-center self-start mt-2 lg:self-center
                "
                >
                  <Link
                    href="/resume.pdf"
                    target="_blank"
                    className="flex items-center bg-dark text-light p-2.5 px-6 rounded-lg text-lg font-semibold hover:bg-light hover:text-dark border-2 border-solid border-transparent hover:border-dark
                  dark:bg-light
                  dark:text-dark
                  hover:dark:bg-dark hover:dark:text-light
                  hover:dark:border-light md:p-2 md:px-4 md:text-base"
                    download={true}
                  >
                    Resume <LinkArrow className={"w-6 ml-1"} />
                  </Link>
                  <Link
                    href="mailto:rajwebz2020@gmail.com"
                    target="_blank"
                    className="ml-4 text-lg font-medium capitalize underline dark:text-light md:text-base"
                  >
                    contact
                  </Link>
                </div>
              </div>
            </div>
          </Layout>

          <HireMe />
          <div className="absolute right-8 bottom-8 inline-block w-24 md:hidden">
            <Image src={lightBulb} alt="" className="w-full h-auto" />
          </div>
        </div>
        <FeaturedProject />
      </main>
    </>
  );
}
