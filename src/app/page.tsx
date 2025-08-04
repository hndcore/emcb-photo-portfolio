import Head from "next/head";
import Header from "./components/Header";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Head>
        <title>Maki Cubero - Fotografía y Video</title>
        <meta name="description" content="Mi forma de ver la vida" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />
      <Hero />
    </div>
  );
}
