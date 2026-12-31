import React from "react";
import { aboutData } from "../../public/data";

const Skills = () => {
  return (
    <section className="mt-64 md:mt-32">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Skills
      </h2>
      <dl className="w-[75%] mx-auto lg:w-[90%] md:w-full">
        {aboutData.skills.map(({ group, items }) => (
          <div
            key={group}
            className="grid grid-cols-4 gap-6 py-6 border-b border-solid border-dark/20 dark:border-light/20 last:border-b-0 md:grid-cols-1 md:gap-3"
          >
            <dt className="text-lg font-bold">{group}</dt>
            <dd className="col-span-3 md:col-span-1">
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-solid border-dark/50 dark:border-light/50 px-3 py-1 font-medium sm:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
