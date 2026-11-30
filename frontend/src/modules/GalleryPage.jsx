const images = [
    {
        filepath: '/src/assets/bay-dock-boats.jpeg',
        caption: 'A marina filled with boats close to where I live, surrounded by small businesses and neighboring houses.',
        title: 'Boats at the Bay'
    },
    {
        filepath: '/src/assets/code-snippet-hashmap.png',
        caption: 'A Python method I made in a school assignment that adds a node (key/value pair) to a hash map.',
        title: 'Python Hash Map Add Method'
    },
    {
        filepath: '/src/assets/computer-desk.jpeg',
        caption: 'A desk I created from countertop and wood supports to house some computers from my large vintage computer collection.',
        title: 'Vintage Computer Desk Setup'
    },
    {
        filepath: '/src/assets/phoenix-pinball.jpg',
        caption: 'A 1978 Williams Phoenix pinball machine that I restored this year.',
        title: 'Williams Phoenix Pinball Machine (1978)'
    },
    {
        filepath: '/src/assets/close-encounters-pinball.jpg',
        caption: 'A 1978 Gottlieb Close Encounters of the Third Kind pinball machine that I also restored this year.',
        title: 'Gottlieb Close Encounters of the Third Kind Pinball Machine (1978)'
    }
]
function GalleryPage(){
    return (
        <>
            <h2>Max's Gallery</h2>
            <p>Here are some projects I've completed over the years, as well as one of my landscape
                photos I took during a photography class.
            </p>
            <article className="gallery">
                {
                    images.map((image) => 
                        <figure>
                            <img src={image.filepath} alt={image.caption} title={image.title} />
                            <figcaption>{image.caption}</figcaption>
                        </figure>
                    )
                }
            </article>
        </>
    )
}
export default GalleryPage;