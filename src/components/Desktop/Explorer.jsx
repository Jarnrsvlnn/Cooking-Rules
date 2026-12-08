// A file-explorer window: the sidebar on the left and the files on the right
// items is a list of { image, name }
export default function Explorer({ items }) {
    return (
        <>
            <aside>
                <div className="user">
                    <img src={`${import.meta.env.BASE_URL}img/user0.png`} alt="" />
                </div>

                <div>
                    <p><img src={`${import.meta.env.BASE_URL}img/star.png`} alt="" /> favorites</p>
                    <p><img src={`${import.meta.env.BASE_URL}img/folder.png`} alt="" /> downloads</p>
                    <p><img src={`${import.meta.env.BASE_URL}img/files.png`} alt="" /> documents</p>
                    <p><img src={`${import.meta.env.BASE_URL}img/trash.png`} alt="" /> trash</p>
                    <p><img src={`${import.meta.env.BASE_URL}img/dwarf.png`} alt="" /> C:/system</p>
                </div>
            </aside>

            <main className="folders">
                <div className="subfolder">
                    <ul className="icons">
                        {/* .map() makes one icon for each item */}
                        {items.map((item) => (
                            <li key={item.name} className="icon">
                                <img src={item.image} alt="" />
                                <h1>{item.name}</h1>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
        </>
    );
}