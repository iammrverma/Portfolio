import React from "react";
import Image from "next/image";

const CardGrid = ({ title, items }) => {
  const columns = items.some(({ image }) => image) ? "" : "grid-cols-2";
  return (
    <section className="my-64 md:my-32">
      <h2 className="font-bold text-8xl mb-32 w-full text-center lg:text-7xl md:text-6xl xs:text-4xl md:mb-16">
        {title}
      </h2>
      <ul className={`w-[75%] mx-auto grid gap-8 lg:w-[90%] md:w-full md:grid-cols-1 ${columns}`}>
        {items.map(({ name, type, description, image, imageBeside, link, linkText }) => (
          <li
            key={name}
            className={`flex items-start rounded-2xl border border-solid border-dark dark:border-light p-8 sm:p-6 ${
              imageBeside ? "gap-8 md:flex-col md:gap-0" : "flex-col"
            }`}
          >
            {image && (
              <Image
                {...image}
                alt={image.alt}
                sizes={
                  imageBeside
                    ? "(max-width: 767px) 90vw, 30vw"
                    : "(max-width: 767px) 90vw, 65vw"
                }
                className={`h-auto rounded-lg border border-solid border-dark/20 dark:border-light/20 ${
                  imageBeside ? "w-2/5 shrink-0 md:w-full md:max-w-sm md:mb-6" : "w-full mb-6"
                }`}
              />
            )}
            <div className="flex flex-col items-start">
              <h3 className="text-2xl font-bold sm:text-xl">{name}</h3>
              <span className="font-medium text-dark/75 dark:text-light/75">
                {type}
              </span>
              <p className="my-4 font-medium md:text-sm">{description}</p>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto font-semibold text-primary dark:text-primaryDark underline underline-offset-2"
                >
                  {linkText}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CardGrid;
