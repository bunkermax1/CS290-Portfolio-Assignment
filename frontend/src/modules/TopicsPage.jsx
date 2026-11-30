function TopicsPage(){
    return (
        <>
            <h2>Topics</h2>
            <nav className="local">
                <a href="#webServers">Web Servers</a>
                <a href="#frontendDesign">Frontend Design</a>
                <a href="#imageOptimization">Image Optimization</a>
                <a href="#favicons">Favicons</a>
            </nav>
            <article id="webServers">
                <h3>Web Servers</h3>
                <p>A server's <strong>designated homepage</strong> is the default webpage
                    that the client receives from the server when the client sends a request
                    for the file at path “/”. The file is usually named index.html, and most servers view
                    a request for “/” as one for “/index.html”, automatically routing the user to that file
                    on the website. The client uses the GET method to retrieve this page from the server.
                    If loaded successfully from the server, the index.html document will be shown with status
                    code 200 (OK). Header request and response data will also be returned, such as the URL,
                    scheme, method, encoding, and content type. Variations of the designated homepage name exist
                    on certain servers. For example, Microsoft's .NET permits the file name default.html. Other
                    servers may use index.js or index.php as their designated homepage file name.
                </p>
                <p>Opening the Developer Tools will show the browser's <strong>Inspector. </strong>
                    Under the Network tab, many resources can be analyzed such as the page status, IP
                    address, the language of the site, and information about the client such as requests
                    and responses. The status of files can also be reviewed, including HTML documents, CSS
                    and JavaScript files. When viewing this page locally, the index.html file loaded with
                    status 200, but the files main.css and main.js failed to load. The details of index.html
                    do not show an IP address or port number because it was loaded locally. When viewing on
                    the server, the file path a1-username/ is shown instead of index.html, with status 200.
                    Files main.css and main.js are still present, but show error 404 (not found). The
                    server-provided favicon loaded with status 200. The details for a1-username/ show an
                    IP address and port 443, the default port for the <strong>Hypertext Transfer Protocol</strong>,
                    or HTTP.
                </p>
                <p>The <strong>favicon</strong>, provided by the server and displayed in the browser tab,
                    shows as status 200 because it was found on the server, received by the client, and displayed
                    correctly on the client end. Files main.css and main.js have a status 404 (not found) because
                    those files do not exist on the server. The client requests these files from the server, but 
                    since the server can't provide them, the client will receive the status 404 for both files.
                </p>
                <p>My web server's URL consists of a scheme, two subdomains, a host domain, and a path to
                    the index.html file. The <strong>scheme</strong> identifies the protocol being used, which in
                    this case is HTTPS. The two <strong>subdomains</strong> are web and engr, and are subsections
                    of the <strong>host domain</strong> oregonstate.edu, which is where my file is hosted and where
                    all client requests get routed to. The <strong>file path</strong> to the document index.html is 
                    ~rileymax/a1-username/, indicating that my specific index.html file is in the rileymax folder,
                    then in the a1-username folder I transferred to the server.
                </p>
            </article>
            <article id="frontendDesign">
                <h3>Frontend Design</h3>
                <p>
                    <strong>Frontend design</strong> is the process of designing the interface that users will actually
                    interact with. It includes the overall page design and visuals, as well as the user experience provided
                    by the graphical user interface. The navigation of this interface needs to make sense for users, and it
                    requires consistency in the following areas: color scheme, fonts, typography, pictures, icons, and
                    illustrations. A single color scheme will keep the interface standard between each page of your site,
                    creating a more pleasant user experience. Choosing one simple font for different parts of your website,
                    such as one for paragraphs and one for headings, make your website as readable as possible. Icons and images
                    must be compressed and scaled appropriately so they can be loaded quickly along with your site. When
                    designing your website, its navigation and user experience must be created with the five “E” s in mind,
                    as explained below:
                </p>
                <dl>
                    <dt><strong>Effective:</strong></dt>
                    <dd>The website needs to be able to help users achieve their goals and receive accurate results from
                        their queries.
                    </dd>
                    <dt><strong>Efficient:</strong></dt>
                    <dd>Users should be able to perform tasks as quickly as possible, with minimal steps needed to
                        achieve fast results.
                    </dd>
                    <dt><strong>Enjoyable/engaging:</strong></dt>
                    <dd>The site needs to match the needs of its intended audience and provide engaging content and
                        design choices. This will ensure the return rate of previous users remains high.
                    </dd>
                    <dt><strong>Easy to learn/navigate:</strong></dt>
                    <dd>The website should be easy, especially for new users, to navigate so that they can locate what
                        they are searching for and achieve their goals quickly. The learning curve needs to be minimal. If users
                        can quickly learn the site and remember how to navigate it if they return, then the site has
                        been designed well.
                    </dd>
                    <dt><strong>Error-free/error-tolerant:</strong></dt>
                    <dd>The site needs to be accessible in order to meet the needs of its audience. User testing needs
                        to be done so that the designers know how and what errors users experience most frequently and
                        fix them. This will help greatly in improving the navigation process for users.
                    </dd>
                </dl>
                <p>
                    Here are the definitions for some HTML <strong>page layout tags:</strong> The <strong>header</strong> element
                    shows the banner for the website and includes identifying information such as the name of the site, a publisher
                    of an article, or a marketing advertisement for a product. This header will often remain the same throughout
                    every page that is part of that particular site to let users know they have not been directed somewhere else.

                    The <strong>nav</strong> element is a block of navigation that will direct a user from the current page to
                    another page on the same site. These elements can include the site's main page, search bar, settings,
                    and legal documentation links. They can be distinguished by different design changes, such as color, spacing,
                    and other appearances that make them stand out.

                    The <strong>main</strong> element is the primary block in HTML code that holds the site's content, such as
                    published stories, photo galleries, and video tutorials. Everything you see on this website is inside the
                    main element in the underlying code (backend).

                    The <strong>section</strong> element creates a group of related content that cannot quite stand on its own.
                    The first child of a section is usually an &lt;h1&gt; heading that describes the content in the section,
                    though articles can be used also.

                    The <strong>article</strong> element is often used inside a section and consists of a single topic with the
                    next lowest level &lt;h2&gt; heading. When multiple article tags are contained in a section, they are
                    marked with different identifiers so that each of them can have different styles.

                    The <strong>aside</strong> element includes content related to an article and is frequently located directly to the
                    left or right of said article. It can be used to create sidebars to ease navigation, though its uses can vary.

                    The <strong>figure/figcaption</strong> elements are similar to the aside element, but are designed to use media
                    such as images or video files, with a caption explaining the contained media.

                    The <strong>blockquote</strong> element is designed to hold long quotations that do not fit well in standard
                    &lt;p&gt; paragraphs. They are styled differently in order to stand out from the paragraphs, and can also
                    include citations for the quote being used.

                    The <strong>footer</strong> element is directly below the main element and holds important site information,
                    such as legal and contact information, copyright statement, and the name of the site owner.

                    The <strong>div</strong> element is a placeholder element primarily designed for dynamic content, but can be
                    used to divide content when the use of other elements, such as sections or articles, do not suit the content.
                </p>
                <ol>
                    <li><strong>Anchors</strong> are elements that create hyperlinks between pages within a website or to different
                        web pages entirely. They link to external content using an <strong>absolute path,</strong> which is the entire
                        URL and file path of the website or document you want to link to, along with some text to describe where the user
                        will be redirected to. When the text is clicked, the user will be automatically taken to the page of the URL
                        contained in the anchor.
                    </li>
                    <li>Anchors can also link to content within the same page, for example, a link between different headings on
                        the page. They do this by linking to an article element within the same page using the identifier of the
                        article. Whenever an HTML tag has an identifier, a hashtag symbol can be used followed by the identifier
                        rather than including the full URL. This will tell the browser where exactly on the website it should land,
                        with that specific article's content showing at the top of the browser's viewport once loaded.
                    </li>
                    <li>
                        To create an anchor that links to another page within the same website, the file path to the specific page
                        is used instead of the full URL. This is called a <strong>relative path.</strong> If the page being linked
                        to is in the same folder as the current page, only the name of the HTML document is needed. If it's in a
                        different folder, you will need to include two dots and a slash (../) for every upward traversal of the
                        current directory until you reach a direct ancestor of the other page. Then the rest of the file path
                        starting from that ancestor can be entered as normal.
                    </li>
                </ol>
            </article>
            <article id="imageOptimization">
                <h3>Optimizing Website Images</h3>
                <p>
                    The six major image optimization specifications for website design are a descriptive file name, small file sizes,
                    fitting to exact dimensions, ensuring correct file format, reducing resolution, and color mode. When naming images,
                    a <strong>descriptive file name</strong> must be used so that search engine optimization can be improved and users
                    can quickly locate your image after doing a search. For example, if your image was of a small black cat, you could
                    name the image small-black-cat.jpg if the image is a JPEG. When adding images to a website, they need to have a
                    <strong> small file size.</strong> This will ensure fast load times so that users will not have to wait a long time
                    for your page to load. This can be done through compression and other techniques explained in this paragraph. One of
                    these techniques is making sure your image is the <strong>exact dimensions</strong> it needs to be to fit on a space
                    of a web page. If your image is bigger than the space you chose it to be in, the file needs to be reduced in size so
                    it can fit in that space and improve load times. Images also need to be in the <strong>correct file format </strong>
                    depending on its use case. For example, online photographs are usually .JPG, but logos icons, and line-art images are
                    usually .GIF. Another way to load image files quickly is to <strong>reduce resolution.</strong> This is similar to
                    reducing their dimensions, but this will reduce the clarity of the image itself, regardless of its dimensions. While it
                    may not look as sharp as a large, uncompressed file, reducing the resolution will mean faster load times due to there
                    being less data to load. Finally, the correct <strong>color mode</strong> will need to be applied to each image file.
                    .PNG, .JPG, .SVG, and WebP image files use the RGB color mode, and .GIF and sometimes .PNG use the Indexed color mode.
                </p>
                <p>
                    Line art typically uses the formats .GIF, .PNG, and .SVG, while photographs typically use the formats .JPG and WebP.
                    <strong> .GIF</strong> files allow for 8-bit transparency and animation, with their edges antialiasing to a single
                    matte background color. <strong>.PNG</strong> files have true transparency by use of an alpha channel, and are best
                    suited for shapes, solid colors, and line art. These files do not distort, and when placed over a background, it
                    will show through any transparent areas in the image. <strong>.SVG</strong> files are designed for two-dimensional,
                    interactive, or animated images, and are derived and marked with XML to make them very crisp and sharp.
                    The <strong>.JPG</strong> format is used exclusively for photographs. After resizing and compressing, they boast very
                    small file sizes while remaining rectangular. <strong>WebP</strong> files are also typically used for photographs and
                    have similar characteristics to .JPG files, but feature an alpha channel to allow true transparency.
                </p>
            </article>
            <article id="favicons">
                <h3>How Are Favicons Used?</h3>
                <p>
                    There are multiple versions of favicons that web developers design to fit different scenarios. For example, a fancier,
                    more detailed favicon can be used for web page logos or touch screen icons, while a more simplistic favicon can be used
                    on a browser tab. Different versions exist for various devices which have multiple resolutions. The browser will receive
                    the files and will automatically determine the correct one to use depending on the use case. When a web page is saved
                    to a mobile phone home screen, the icon you see is actually one of the favicon files, this version typically having a
                    colored background to distinguish it from your home screen wallpaper. Favicons can be saved in .GIF, .PNG, .ICO, and .SVG
                    file formats.
                </p>
            </article>
            <article>
                <h3></h3>
                <p></p>
            </article>
        </>
    )
}
export default TopicsPage;