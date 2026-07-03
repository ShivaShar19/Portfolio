import MainLayout from "../layouts/MainLayout";

import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
// import FeaturedProjects from "../components/home/FeaturedProjects";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <Stats />
    </MainLayout>
  );
}

export default Home;