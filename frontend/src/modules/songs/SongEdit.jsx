import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
export const SongEdit = ( { songToEdit } ) => {
    const [title, setTitle] = useState(songToEdit.title);
    const [artist, setArtist] = useState(songToEdit.artist);
    const [timesPlayed, setTimesPlayed] = useState(songToEdit.timesPlayed);
    const [release, setRelease] = useState(songToEdit.release.slice(0,10));
    const redirect = useNavigate();
    const editSong = async () => {
        const response = await fetch(`/songs/${songToEdit._id}`, {
            method: 'PUT',
            body: JSON.stringify({ 
                title: title, 
                artist: artist, 
                timesPlayed: timesPlayed,
                release: release
            }),
            headers: {'Content-Type': 'application/json',},
        });
        if (response.status === 200) {
            alert(`Song edited successfully! You will now be redirected back to your collection.`);
        } else {
            const errMessage = await response.json();
            alert(`Unable to edit your song. Refresh the page and try again. Error ${response.status}. ${errMessage.Error}`);
        }
        redirect("/songsPage");
    }
    return(
        <>
            <h2>Songs Collection</h2>
            <article>
                <h3>Edit a Song</h3>
                <p>Edit details about this song below.</p>
                <table>
                    <caption>Edit this Song:</caption>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Artist</th>
                            <th>Times Played</th>
                            <th>Release Date</th>
                            <th>Finished?</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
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
                                    <button type="submit" id="submit" onClick={editSong}>Save Edit</button>
                                </label>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </article>
        </>
    )
}
export default SongEdit;