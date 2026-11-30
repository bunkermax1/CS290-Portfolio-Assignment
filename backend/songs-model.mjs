// Models for the Song Collection

// Import dependencies.
import mongoose from 'mongoose';
import 'dotenv/config';

// Connect based on the .env file parameters.
mongoose.connect(
    process.env.MONGODB_CONNECT_STRING,
    { useNewUrlParser: true }
);
const db = mongoose.connection;

// Confirm that the database has connected and print a message in the console.
db.once("open", (err) => {
    if(err){
        res.status(500).json({ Error: 'Unable to connect to the songs database collection.' });
    } else  {
        console.log('Successfully connected to the songs database collection.');
    }
});

// SCHEMA: Define the collection's schema.
const songSchema = mongoose.Schema({
	title: { type: String, required: true },
    artist: { type: String, required: true},
	timesPlayed: { type: Number, required: true },
	release: { type: Date, required: true, default: Date.now }
});

// Compile the model from the schema 
// by defining the collection name "songs".
const songs = mongoose.model('Songs', songSchema);


// CREATE model *****************************************
const createSong = async (title, artist, timesPlayed, release) => {
    const song = new songs({ 
        title: title, 
        artist: artist,
        timesPlayed: timesPlayed, 
        release: release 
    });
    return song.save();
}


// RETRIEVE model *****************************************
// Retrieve all documents and return a promise.
const retrieveSongs = async () => {
    const query = songs.find();
    return query.exec();
}

// RETRIEVE by ID
const retrieveSongByID = async (_id) => {
    const query = songs.findById({_id: _id});
    return query.exec();
}

// DELETE model based on _id  *****************************************
const deleteSongById = async (_id) => {
    const result = await songs.deleteOne({_id: _id});
    return result.deletedCount;
};


// UPDATE model *****************************************************
const updateSong = async (_id, title, artist, timesPlayed, release) => {
    const result = await songs.replaceOne({_id: _id }, {
        title: title,
        artist: artist,
        timesPlayed: timesPlayed,
        release: release
    });
    return { 
        _id: _id, 
        title: title,
        artist: artist,
        timesPlayed: timesPlayed,
        release: release 
    }
}

// EXPORT the variables for use in the controller file.
export { createSong, retrieveSongs, retrieveSongByID, updateSong, deleteSongById }