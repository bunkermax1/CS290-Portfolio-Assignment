// Controllers for the Song Collection

import 'dotenv/config';
import express from 'express';
import * as songs from './songs-model.mjs';

const PORT = process.env.PORT;
const app = express();
app.use(express.json());  // REST needs JSON MIME type.


// CREATE controller ******************************************
app.post ('/songs', (req,res) => { 
    songs.createSong(
        req.body.title, 
        req.body.artist,
        req.body.timesPlayed, 
        req.body.release
        )
        .then(song => {
            console.log(`"${song.title}" was added to the collection.`);
            res.status(201).json(song);
        })
        .catch(error => {
            console.log(error);
            res.status(400).json({ Error: 'Song creation failed. Please check data entries and try again.' });
        });
});


// RETRIEVE controller ****************************************************
app.get('/songs', (req, res) => {
    songs.retrieveSongs()
        .then(songs => { 
            if (songs !== null) {
                console.log(`All songs were retrieved from the collection.`);
                res.json(songs);
            } else {
                res.status(404).json({ Error: 'The songs database collection is empty. Add something first.' });
            }         
         })
        .catch(error => {
            console.log(error);
            res.status(400).json({ Error: 'Server Error - unable to locate songs collection. Try again later.' });
        });
});


// RETRIEVE by ID controller
app.get('/songs/:_id', (req, res) => {
    songs.retrieveSongByID(req.params._id)
    .then(song => { 
        if (song !== null) {
            console.log(`"${song.title}" was retrieved, based on its ID.`);
            res.json(song);
        } else {
            res.status(404).json({ Error: 'No song with that ID exists. Cannot retrieve.' });
        }         
     })
    .catch(error => {
        console.log(error);
        res.status(400).json({ Error: 'Server Error - unable to retrieve this song. Try again later.' });
    });

});


// UPDATE controller ************************************
app.put('/songs/:_id', (req, res) => {
    songs.updateSong(
        req.params._id, 
        req.body.title, 
        req.body.artist,
        req.body.timesPlayed, 
        req.body.release
    )
    .then(song => {
        console.log(`"${song.title}" was updated.`);
        res.json(song);
    })
    .catch(error => {
        console.log(error);
        res.status(400).json({ Error: 'Song update failed. Check for valid data entries and try again.' });
    });
});


// DELETE Controller ******************************
app.delete('/songs/:_id', (req, res) => {
    songs.deleteSongById(req.params._id)
        .then(deletedCount => {
            if (deletedCount === 1) {
                console.log(`Based on its ID, ${deletedCount} song was deleted.`);
                res.status(200).send({ Success: `The song with ID ${req.params._id} was deleted.` });
            } else {
                res.status(404).json({ Error: 'No song with that ID exists. Cannot delete.' });
            }
        })
        .catch(error => {
            console.error(error);
            res.send({ Error: 'Server Error - Unable to delete this song. Try again later.' });
        });
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}...`);
});