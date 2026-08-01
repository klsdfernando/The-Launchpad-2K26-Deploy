import { ChevronLeft, HomeIcon } from "lucide-react";
import Register from "../components/Register";
import FireflyParticles from "../components/FireflyParticles";

export default function RegisterPage() {
    const handlePrev = () => { };

    return (
        <main className="flex items-center gap-10 justify-center max-w-screen self-center overflow-hidden">
            <FireflyParticles />

            <div className="flex flex-col lg:gap-3 max-w-7xl m-4 sm:mx-6 lg:mx-8">
                <button
                    type="button"
                    className="z-10 px-6 py-3 rounded-xl justify-center font-semibold text-slate-600 border bg-white border-slate-300 hover:bg-indigo-600 active:bg-indigo-600 hover:text-white active:text-white cursor-pointer transition-colors flex items-center gap-2"
                >
                    <HomeIcon className="w-5 h-5" />
                    Home
                </button>

                <Register />
            </div>
        </main>
    );
}
