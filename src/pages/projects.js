import TransitionEffect from "@/components/TransitionEffect";
import AnimatedText from "@/components/AnimatedText";
import { ProjectCard } from "@/components/Card";
import Layout from "@/components/Layout";
import { getProjects } from "@/firebase";
import Seo from "@/components/Seo";


const Projects = ({ data }) => {
  return (
    <>
      <Seo
        title="Projects | Raj Verma"
        description="Web development projects by Raj Verma (iammrverma), built with React, Node.js, Express, MongoDB and SQL, with live demos and source code."
        path="/projects"
      />
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="Imagination Trumps Knowledge!"
            className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />
          {data && data.length > 0 && (
            <>
              <div className="flex flex-col items-center justify-center">
                {data.map((project) => (
                  <div
                    key={project.id}
                    className="w-[60vw] mb-32 sm:w-[80vw] md:mb-24"
                  >
                    <ProjectCard
                      title={project.title}
                      images={project.images}
                      summary={project.summary}
                      link={project.link ? project.link : ""}
                      githubLink={project.githubLink}
                      skills={project.skills}
                      isLive={project.link ? true : false}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </Layout>
      </main>
    </>
  );
};

export async function getServerSideProps() {
  try {
    const data = await getProjects();
    return { props: { data } };
  } catch (e) {
    console.error("Error fetching Projects", e);
    return { props: { data: [] } };
  }
}

export default Projects;
