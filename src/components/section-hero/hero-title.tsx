import { heroLetters } from "./hero-letters";

export const HeroTitle = () => {
    return (
        <svg viewBox="466 472 4558 952" className="w-full fill-accent">
            {heroLetters.map((letter) => (
                <path key={letter.id} d={letter.path}/>
            ))}
        </svg>
    );
};