import React from "react";


function Popup({selected, closePopup}) {
    return (
        <section className="popup">
            <div className="content">
                <h2>{ selected.Title } <span>({ selected.Year })</span></h2>
                <p className="rating">Rating: {selected.imdbRating}</p>
                <div className="plot">
                    <img src={selected.Poster}/>
                    <p>Rated: {selected.Rated}<br/><br/>
                        Runtime: {selected.Runtime}<br/><br/>
                        Genre: {selected.Genre}<br/><br/>
                        Director: {selected.Director}<br/><br/>
                        Writer: {selected.Writer}<br/><br/>
                        Actors: {selected.Actors}<br/><br/>
                        Awards: {selected.Awards}<br/><br/>
                        <b>Plot</b><br/><br/>
                        { selected.Plot }</p>
                </div>
                <button className="close" onClick={closePopup}>Close</button>
            </div>
        </section>
    )
}
export default Popup