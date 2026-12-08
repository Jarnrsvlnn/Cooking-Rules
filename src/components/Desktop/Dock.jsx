import MusicPlayer from "./MusicPlayer";
import "./Dock.css";

export default function Dock({ onOpen, autoPlay }) {
    return (
        <footer>
            <section className="icon-wrapper">
                <MusicPlayer autoPlay={autoPlay} />
               
                <img
                    className="dock-quiz"
                    src={`${import.meta.env.BASE_URL}img/m3.png`}
                    alt="quiz"
                    onClick={() => onOpen("quiz")}
                />

                <img
                    className="dock-credits"
                    src={`${import.meta.env.BASE_URL}img/m4.png`}
                    alt="credits"
                    onClick={() => onOpen("credits")}
                />
            </section>
        </footer>
    );
}
