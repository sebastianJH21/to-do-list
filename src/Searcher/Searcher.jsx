import './Searcher.css';

function Searcher({ setTextSearch, setStatusFind }) {
    const catchStatus = (value) => setStatusFind(value === "" ? null : value === "1")

    return (
        <section className="searcher">
            <input type="text" placeholder='Search task...' onKeyUp={(e) => setTextSearch(e.target.value)} />
            <select name="filter" id="filter" onChange={(e) => catchStatus(e.target.value)}>
                <option value="">All</option>
                <option value="1">Completed</option>
                <option value="0">Pending</option>
            </select>
        </section>
    )
}

export default Searcher