import "./Monitor.css";

function Monitor({ children }) {
    return (
        <div className="monitor-container">
            <div className="monitor-screen">
                {children}
            </div>

            <div className="monitor-stand"></div>
        </div>
    );
}

export default Monitor;