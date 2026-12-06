// A file-explorer window: the sidebar on the left and the files on the right
// items is a list of { image, name }
export default function Explorer({ items }) {
    return (
        <>
            <aside>
                <div className="user">
                    <img src="/img/user0.png" alt="" />
                </div>

                <div>
                    <p><img src="/img/star.png" alt="" /> favorites</p>
                    <p><img src="/img/folder.png" alt="" /> downloads</p>
                    <p><img src="/img/files.png" alt="" /> documents</p>
                    <p><img src="/img/trash.png" alt="" /> trash</p>
                    <p><img src="/img/dwarf.png" alt="" /> C:/system</p>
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