import Song from './Song.jsx';

function SongList( {songs, onDelete, onEdit} ) {
    return(
        <>
            <table id="songs">
                <caption>Add, Edit, and Delete Songs</caption>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Artist</th>
                        <th>Times Played</th>
                        <th>Release Date</th>
                        <th>Delete</th>
                        <th>Edit</th>
                    </tr>
                </thead>
                <tbody>
                {songs.map((song, i) => 
                    <Song 
                        song={song} 
                        key={i}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />)}
                </tbody>
            </table>
        </>
    )
}
export default SongList;