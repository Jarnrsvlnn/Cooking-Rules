import { useState } from "react";
import Window from "./Window";
import Explorer from "./Explorer";
import Clock from "./Clock";
import Dock from "./Dock";
import QuizUI from "../../pages/QuizUI";
import Credits from "../Miscellaneous/Credits";
import "./Desktop.css";

// The files shown inside the computer window
const computerItems = [
    { image: `${import.meta.env.BASE_URL}img/icon1.png`, name: "images" },
    { image: `${import.meta.env.BASE_URL}img/icon1.png`, name: "games" },
    { image: `${import.meta.env.BASE_URL}img/icon1.png`, name: "movies" },
];

// The files shown inside the trash window
const trashItems = [
    { label: "computer", image: `${import.meta.env.BASE_URL}img/dwarf.png`, opens: "computer" },
    { label: "favorites", image: `${import.meta.env.BASE_URL}img/star.png`, opens: "computer" },
    { label: "documents", image: `${import.meta.env.BASE_URL}img/files.png`, opens: "computer" },
    { label: "trash", image: `${import.meta.env.BASE_URL}img/trash.png`, opens: "trash" },
];

// Every window. To add one, add one more object here.
const windows = [
    { id: "computer", title: "Abigail's PC", content: <Explorer items={computerItems} /> },
    { id: "trash", title: "trash", content: <Explorer items={trashItems} /> },
    { id: "quiz", title: "Stardew Quiz", content: <QuizUI /> },
    { id: "credits", title: "Credits", content: <Credits /> },
];

// The icons on the left. "opens" is the id of the window each one opens.
const icons = [
    { label: "computer", image: `${import.meta.env.BASE_URL}img/dwarf.png`, opens: "computer" },
    { label: "favorites", image: `${import.meta.env.BASE_URL}img/star.png`, opens: "computer" },
    { label: "documents", image: `${import.meta.env.BASE_URL}img/files.png`, opens: "computer" },
    { label: "trash", image: `${import.meta.env.BASE_URL}img/trash.png`, opens: "trash" },
];

// "booted" is true once the loading screen has finished
export default function Desktop({ booted }) {
    // List of open window ids. It starts EMPTY, so nothing opens by itself.
    // The LAST id in the list is the window on top.
    const [openIds, setOpenIds] = useState([]);

    // Open a window, or bring it to the front if it's already open
    function openApp(id) {
        setOpenIds((list) => [...list.filter((x) => x !== id), id]);
    }

    // Close a window: keep every id except this one
    function closeApp(id) {
        setOpenIds((list) => list.filter((x) => x !== id));
    }

    return (
        <div className="desktop">
            {/* Decorations that float across the screen */}
            <img src={`${import.meta.env.BASE_URL}img/stars.png`} className="stars1" alt="" />
            <img src={`${import.meta.env.BASE_URL}img/stars.png`} className="stars2" alt="" />
            <img src={`${import.meta.env.BASE_URL}img/bird.gif`} className="bird1" alt="" />
            <img src={`${import.meta.env.BASE_URL}img/bird.gif`} className="bird2" alt="" />

            {/* The title, centered at the top */}
            <img src={`${import.meta.env.BASE_URL}img/title.png`} className="title-logo" alt="Stardew Quiz" />

            {/* One Window per entry; "opened" decides if it is visible */}
            {windows.map((win) => (
                <Window
                    key={win.id}
                    title={win.title}
                    opened={openIds.includes(win.id)}
                    zIndex={5 + openIds.indexOf(win.id)}
                    onFocus={() => openApp(win.id)}
                    onClose={() => closeApp(win.id)}
                >
                    {win.content}
                </Window>
            ))}

            <Clock />

            {/* The icon list on the left */}
            <section className="subicon">
                <ul className="icons">
                    {icons.map((icon) => (
                        <li key={icon.label} className="icon" onClick={() => openApp(icon.opens)}>
                            <img src={icon.image} alt="" />
                            <h1>{icon.label}</h1>
                        </li>
                    ))}
                </ul>
            </section>

            {/* autoPlay turns true when loading finishes, which starts the music */}
            <Dock onOpen={openApp} autoPlay={booted} />
        </div>
    );
}