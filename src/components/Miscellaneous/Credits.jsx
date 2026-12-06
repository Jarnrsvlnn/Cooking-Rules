// EDIT HERE: write the names of your team members, one per line
const members = [
    "SANEZ",
    "SEVILLENA",
    "LILAM",
    "ENDOZO",
];

export default function Credits() {
    return (
        <main className="credits">
            {/* The big title */}
            <div className="credits-title">MADE BY:</div>

            {/* .map() makes one big line for each member */}
            {members.map((name) => (
                <div key={name} className="credits-name">{name}</div>
            ))}
        </main>
    );
}