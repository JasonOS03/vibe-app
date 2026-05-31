import ShowNav from "../components/navbar";
import InBox from "../components/inputbox";  

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ShowNav />
        <h1 className="text-5xl font-bold text-center">Welcome to VibeApp!</h1>
        <InBox />
      </main>
    </div>
  );
}


