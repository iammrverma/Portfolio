import React from "react";
import Link from "next/link";
import { featuredProject } from "../../public/data";

const Request = ({ method, path, children }) => (
  <div>
    <p>
      <span className="font-bold text-[#e08b57]">{method}</span> {path}
    </p>
    <pre className="mt-2 whitespace-pre-wrap break-words text-light/75">
      {children}
    </pre>
  </div>
);

const FeaturedProject = () => {
  const { title, summary, points, link } = featuredProject;
  return (
    <section className="px-32 pb-32 xl:px-24 lg:px-16 md:px-12 md:pb-20 sm:px-8">
      <div className="grid grid-cols-2 gap-16 items-center border-t border-solid border-dark/20 dark:border-light/20 pt-24 lg:grid-cols-1 lg:gap-10 md:pt-16">
        <div>
          <span className="font-semibold text-primary dark:text-primaryDark">
            Featured project
          </span>
          <h2 className="mt-2 text-5xl font-bold md:text-4xl sm:text-3xl">
            {title}
          </h2>
          <p className="my-4 font-medium md:text-sm">{summary}</p>
          <ul className="list-disc pl-5 font-medium md:text-sm">
            {points.map((point) => (
              <li key={point} className="my-1">
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-dark dark:bg-light text-light dark:text-dark px-6 py-2.5 text-lg font-semibold md:text-base"
            >
              Try the live demo
            </a>
            <Link
              href="/projects"
              className="text-lg font-medium underline md:text-base"
            >
              All projects
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-2xl bg-[#1c1714] border border-solid border-light/20 p-8 font-mono text-sm text-light sm:p-5 sm:text-xs">
          <Request method="POST" path="/pets">
            {`{ "name": "Mochi", "species": "cat" }`}
          </Request>
          <Request method="GET" path="/pets?species=cat">
            {`{ "items": [
  { "id": "48a6fbb0…", "name": "Mochi", "species": "cat" }
] }`}
          </Request>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
