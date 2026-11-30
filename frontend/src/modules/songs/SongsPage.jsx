import { React, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SongList from './SongList.jsx';
import { Link } from 'react-router-dom';
import { FiPlus } from "react-icons/fi";

function SongsPage({ setSong }) {
    const redirect = useNavigate();
    const [songs, setSongs] = useState([]);
    const loadSongs = async () => {
        const response = await fetch('/songs');
        const songs = await response.json();
        setSongs(songs);
    }
    const onEditSong = async song => {
        setSong(song);
        redirect("/update");
    }
    const onDeleteSong = async _id => {
        const response = await fetch(`/songs/${_id}`, { method: 'DELETE' });
        if (response.status === 200) {
            const getResponse = await fetch('/songs');
            const songs = await getResponse.json();
            setSongs(songs);
        } else {
            console.error(`Unable to delete song = ${_id}, status code = 
            ${response.status}`)
        }
    }
    useEffect(() => {
        loadSongs();
    }, []);
    return(
        <>
            <h2>Songs Collection</h2>
            <article>
                <h3>Table of Songs</h3>
                <p>View and customize your songs collection here.</p>
                <nav className='local addSong'><Link to="/create"><FiPlus /> Add Song</Link></nav>
                <SongList
                    songs={songs}
                    onEdit={onEditSong}
                    onDelete={onDeleteSong}
                />
            </article>
        </>
    )
}
export default SongsPage;