import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

export const SongAdd = () => {
    const [title, setTitle] = useState('');
    const [artist, setArtist] = useState('');
    const [timesPlayed, setTimesPlayed] = useState('');
    const [release, setRelease] = useState('');
    const redirect = useNavigate();
    const addSong = async (event) => {
        event.preventDefault();
        const newSong = { title, artist, timesPlayed, release };
        try {
            const response = await fetch('/songs', {
                method: 'post',
                body: JSON.stringify(newSong),
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if(response.status === 201){
               alert(`Song added successfully! You will now be redirected back to your collection.`);
               redirect("/songsPage");
            } else {
                alert(`Unable to add your song. Error = ${response.status}`);
            }
        } catch (error) {
             alert(`An error has occurred. Refresh the page and retry. Error = ${response.status}`);
        }
    };
    return(
        <>
            <h2>Songs Collection</h2>
            <article>
                <h3>Add a Song</h3>
                <p>Use the form below to add a song to your collection.</p>
                <form id="" onSubmit={addSong} >
                    <table>
                        <caption>Which song are you adding?</caption>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Artist</th>
                                <th>Times Played</th>
                                <th>Release Date</th>
                                <th>Finished?</th>
                            </tr>
                        </thead>
                        <td>
                            <label htmlFor="title"></label>
                            <input type="text" placeholder="Song title" id="title"
                                value={title}
                                required
                                onChange={e => setTitle(e.target.value)} 
                            />
                        </td>
                        <td>
                            <label htmlFor="artist"></label>
                            <input type="text" placeholder="Song artist" id="artist"
                                value={artist}
                                required
                                onChange={e => setArtist(e.target.value)} 
                            />
                        </td>
                        <td>
                            <label htmlFor="plays"></label>
                            <input type="number" placeholder="0-10k" id="plays"
                                value={timesPlayed}
                                required
                                min={0}
                                max={10000}
                                onChange={e => setTimesPlayed(e.target.value)} 
                            />
                        </td>
                        <td>
                            <label htmlFor="release"></label>
                            <input type="date" placeholder="Song release date" id="release"
                                value={release}
                                required
                                onChange={e => setRelease(e.target.value)}
                            /> 
                        </td>
                        <td>
                            <label htmlFor="submit">
                                <button type="submit" id="submit">Add Song</button>
                            </label>
                        </td>
                    </table>
                </form>
            </article>
        </>
    )
}
export default SongAdd;