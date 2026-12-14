import { HeroTitle } from "./hero-title";

export const Hero = () => {
    return (
        <section className="realtive min-h-svh overflow-hidden bg-amber-50">
            <h1><HeroTitle/></h1>
            <p className="text-accent">Technical Designer</p>
        </section>
    );
};