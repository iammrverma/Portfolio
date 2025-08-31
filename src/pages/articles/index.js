import TransitionEffect from "@/components/TransitionEffect";
import { motion, useMotionValue } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import { getArticlesMeta } from "@/firebase";
import Layout from "@/components/Layout";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";


const FramerImage = motion(Image);

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef(null);

  function handleMouse(event) {
    if (imgRef.current) {
      imgRef.current.style.display = "inline-block";
      x.set(event.pageX);
      y.set(-10);
    }
  }

  function handleMouseLeave() {
    if (imgRef.current) {
      imgRef.current.style.display = "none";
      x.set(0);
      y.set(0);
    }
  }

  return (
    <Link
      href={link}
      target="_blank"
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="relative"
    >
      <h2 className="capitalize text-xl font-semibold hover:underline">
        {title}
      </h2>
      <motion.div
        ref={imgRef}
        style={{ translateX: x, translateY: y, display: "none" }} // 👈 hide by default
        className="absolute z-20 pointer-events-none"
      >
        <Image
          src={img}
          alt={title}
          width={400}
          height={300}
          className="rounded-lg"
        />
      </motion.div>
    </Link>
  );
};

const Article = ({ img, title, minRead, link }) => {
  return (
    <motion.li
      initial={{ y: 200, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="relative w-full p-4 py-6 my-4 rounded-xl flex items-center justify-between bg-light dark:bg-dark text-dark dark:text-light first:mt-0 border border-solid border-dark dark:border-light border-r-4 border-b-4 sm:flex-col"
    >
      <MovingImg title={title} img={img} link={link} />
      <span className="text-primary dark:text-primaryDark font-semibold pl-4 sm:self-start sm:pl-0 xs:text-sm">
        {minRead} min read
      </span>
    </motion.li>
  );
};

const FeaturedArticle = ({
  img,
  title,
  minRead,
  summary,
  link,
  datePosted,
}) => {
  return (
    <li className="col-span-1 w-full p-4 bg-light dark:bg-dark border border-solid border-dark dark:border-light rounded-2xl relative">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark dark:bg-light rounded-br-3xl" />
      <Link
        href={link}
        target="_blank"
        className="w-full inline-block cursor-pointer overflow-hidden rounded-lg relative"
      >
        <FramerImage
          src={img}
          alt={title}
          className="w-full h-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          priority
          width={400}
          height={300}
          sizes="(max-width:768px) 100vw, (max-width: 1200px) 50vw, 50vw"
        />
      </Link>
      <Link href={link} target="_blank">
        <h2 className="capitalize text-2xl font-bold my-2 mt-4 hover:underline dark:text-light xs:text-lg ">
          {title}
        </h2>
      </Link>
      <p className="text-sm mb-2 text-dark/75 dark:text-light/75">{summary}</p>
      <div className="flex justify-between">
        <span className="text-primary dark:text-primaryDark font-semibold">
          {minRead} min read
        </span>
        <span className="text-dark/75 dark:text-light/75">{datePosted}</span>
      </div>
    </li>
  );
};

const articles = ({ data }) => {
  const featuredArticles = data.filter((article) => article.isFeatured);
  const articles = data.filter((article) => !article.isFeatured);
  return (
    <>
      <Head>
        <title>Articles By iammrverma</title>
        <meta
          name="description"
          content={`Read ${data.length} insightful articles on web development, React, Tech, Firebase, and more. Updated regularly with fresh content by iammrverma.`}
        />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center overflow-hidden dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="words can change the world!"
            className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />
          {featuredArticles && featuredArticles.length > 0 && (
            <ul className="grid grid-cols-2 gap-16 lg:gap-8 md:grid-cols-1 md:gap-y-16">
              {featuredArticles.map((meta) => {
                const {
                  imageUrl,
                  title,
                  slug,
                  minRead,
                  description,
                  timestamp,
                } = meta;
                if (!imageUrl || !title || !slug) {
                  console.log("unworthy to render", meta.slug);
                  return null;
                }
                const formattedDate = new Date(timestamp)
                  .toISOString()
                  .split("T")[0];
                return (
                  <FeaturedArticle
                    key={slug}
                    minRead={minRead}
                    summary={description}
                    title={title}
                    link={"articles/" + slug}
                    img={imageUrl}
                    datePosted={formattedDate}
                  />
                );
              })}
            </ul>
          )}
          <h2 className="font-bold text-4xl w-full text-center my-16 mt-32">
            All Articles
          </h2>
          {articles && articles.length > 0 && (
            <div className="flex flex-col justify-center">
              <ul>
                {articles.map((meta) => {
                  const { imageUrl, title, slug, minRead } = meta;
                  if (!imageUrl || !title || !slug) {
                    console.log("unworthy to render", meta.slug);
                    return null;
                  }
                  return (
                    <Article
                      key={slug}
                      img={imageUrl}
                      title={title}
                      minRead={minRead}
                      link={"articles/" + slug}
                    />
                  );
                })}
              </ul>
            </div>
          )}
        </Layout>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: data.map((meta, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://iamrverma.tech/articles/${meta.slug}`,
              name: meta.title,
            })),
          }),
        }}
      />
    </>
  );
};

export async function getServerSideProps() {
  try {
    const data = await getArticlesMeta();
    return { props: { data } };
  } catch (e) {
    console.log("Error fetching Articles Meta", e);
    return { props: { data: [] } };
  }
}

export default articles;
