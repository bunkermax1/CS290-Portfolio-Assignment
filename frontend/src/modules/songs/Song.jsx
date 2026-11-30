import { IoMdRemoveCircle } from "react-icons/io";
import { MdFormatListBulleted } from "react-icons/md";
function Song({ song, onEdit, onDelete}) {
    return (
        <tr>
            <td>{song.title}</td>
            <td>{song.artist}</td>
            <td>{song.timesPlayed}</td>
            <td>{song.release.slice(0,10)}</td>
            <td><IoMdRemoveCircle className="tableIcon" onClick={() => onDelete(song._id)} /></td>
            <td><MdFormatListBulleted className="tableIcon" onClick={() => onEdit(song)} /></td>
        </tr>
    );
}
export default Song;