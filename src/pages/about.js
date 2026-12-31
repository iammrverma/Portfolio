import TransitionEffect from "@/components/TransitionEffect";
import AnimatedText from "@/components/AnimatedText";
import React from "react";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import CardGrid from "@/components/CardGrid";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

import { aboutData } from "../../public/data";


const about = () => {
  return (
    <>
      <Seo
        title="About Raj Verma | Full Stack Developer"
        description={aboutData.metaDescription}
        path="/about"
      />
      <TransitionEffect />
      <main className="flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text={aboutData.quote}
            className="mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />
          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div
              className="col-span-5 flex flex-col items-start justify-start text-lg xl:col-span-8 md:text-base"
            >
              <h2 className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75">
                Bio
              </h2>
              <p className="font-medium">{aboutData.bio[0]}</p>

              <p className="font-medium my-4">{aboutData.bio[1]}</p>

              <p className="my-6 font-medium">{aboutData.bio[2]}</p>
            </div>

            <dl className="col-span-3 flex flex-col justify-between gap-8 text-right xl:col-span-8 xl:flex-row xl:text-left sm:flex-col sm:gap-6">
              {aboutData.highlights.map(({ label, value }) => (
                <div key={label}>
                  <dt className="font-medium text-dark/75 dark:text-light/75">
                    {label}
                  </dt>
                  <dd className="text-2xl font-bold md:text-xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Skills />
          <Experience />
          <CardGrid title="Published Tools" items={aboutData.tools} />
          <CardGrid title="Achievements" items={aboutData.achievements} />
          <CardGrid title="Design Work" items={aboutData.designWork} />
          <Education />
        </Layout>
      </main>
    </>
  );
};

export default about;
