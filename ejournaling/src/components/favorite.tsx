import Image from "next/image";

export default function Favorite(){
    return(
        <div className="mt-20 text-center text-black">
            <h3 className="text-4xl">Admin's Favorites</h3>
            <div className="flex mx-32 mt-12">
                <Image
                    src={"/Template.jpg"}
                    alt= "logo"
                    width={200}
                    height={200}
                    className="rounded-lg border border-black flex-shrink-0"
                />
                <div className="text-left mx-8">
                    <h3 className="text-2xl">Healthy Lifestyle</h3>
                    <p className="py-8">A healthy lifestyle template is a simple framework that helps people organize and track habits for better well-being. It usually covers key areas like nutrition, fitness, sleep, and mental health, giving space to plan meals, log workouts, monitor water intake, track sleep, and reflect on progress. The goal is to make healthy living structured, consistent, and easier to follow. </p>
                </div>
            </div>
            <div className="flex mx-32 mt-12">
                <Image
                    src={"/Template.jpg"}
                    alt= "logo"
                    width={200}
                    height={200}
                    className="rounded-lg border border-black flex-shrink-0"
                />
                <div className="text-left mx-8">
                    <h3 className="text-2xl">Healthy Lifestyle</h3>
                    <p className="py-8">A healthy lifestyle template is a simple framework that helps people organize and track habits for better well-being. It usually covers key areas like nutrition, fitness, sleep, and mental health, giving space to plan meals, log workouts, monitor water intake, track sleep, and reflect on progress. The goal is to make healthy living structured, consistent, and easier to follow. </p>
                </div>
            </div>
        </div>
    );
}