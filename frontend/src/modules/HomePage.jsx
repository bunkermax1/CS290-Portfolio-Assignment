function HomePage(){
    return (
        <>
            <h2>Welcome to my Portfolio Website</h2>
            <article>
                <h3>My Career Goals</h3>
                <p>
                    As of December 2024, I am currently pursuing a bachelor's
                    degree in Computer Science at Oregon State University after
                    receiving my associate's degree in the same field from Tacoma
                    Community College in Tacoma, WA. I am passionate about both
                    software and hardware development, and I plan to pursue a career
                    doing one or both of these things. I may end up switching to a
                    bachelor's degree in electrical engineering due to my interest
                    in hardware development, but I am still undecided at this time.
                    Because of this, I'm not sure where exactly I want to work, but I will probably
                    start out working for some smaller companies on their software or
                    hardware design teams. Over time, I may migrate to bigger
                    and more well-known companies such as Apple, Google, or Microsoft.
                </p>
                <h3>Technologies Used</h3>
                <p>
                    This website was created with several technologies.
                    <dl>
                        <dt><strong>MERN &#40;MongoDB, Express, React, Node.js&#41;:</strong></dt>
                        <dd>
                            <strong>MongoDB</strong> is a document-oriented database
                            management system that stores data in JSON format. In this
                            website, it is used to store song information in separate documents
                            entered by the user on the Songs page.
                            <br/>
                            <strong>Express</strong> is a framework that provides APIs of
                            various common tasks for web applications, such as port and route
                            definition, handling requests via middleware, and using GET and POST
                            as methods to send data. Express is actively listening for HTML requests
                            where this website is hosted, so it is powering the entire website.
                            <br/>
                            <strong>React</strong> is a framework designed for creating frontend applications.
                            Applications written with React are based around reusable “components”,
                            thereby not requiring complete rewrites to create new parts of an application.
                            Because this website was made with React, it modifies the underlying React
                            components instead of the entire DOM tree, reducing the work the browser has to do.
                            <br/>
                            <strong>Node.js</strong> is an open source JavaScript runtime environment
                            used for developing server-side and network applications. It allows for the
                            installation of preexisting modules and packages to make the development
                            process easier for both backend and frontend applications.
                            <br/>
                            <br/>
                        </dd>
                        <dt><strong>HTML, CSS, JavaScript:</strong></dt>
                        <dd>
                            Like most websites, this one was created using the HyperText Markup
                            Language <strong>&#40;HTML&#41;</strong>. It is used to specify which elements are used
                            on any page on the site, such as paragraphs, lists, tables, and images.
                            Cascading Style Sheets, or <strong>CSS,</strong> is the language used to style
                            these elements. Content alignment, color, size, margins, scalability, and much more
                            can only be achieved on HTML websites using CSS. This website
                            uses <strong>JavaScript</strong> as its main programming language, which was designed
                            from the ground up to be used with web development. React is using slightly
                            modified HTML and JavaScript throughout parts of the website, but is functionally
                            identical.
                            <br/>
                            <br/>
                        </dd>
                        <dt><strong>Asynchronous Programming:</strong></dt>
                        <dd>
                            JavaScript runs code one line at a time and cannot execute anything else until
                            the previous line or function is completed. This would result in very slow load
                            times as each element would have to load one at a time, and the user could only
                            interact with the website after everything was loaded. <strong>Asynchronous programming </strong>
                            solves this by implementing asynchronous functions, which do not
                            block incoming code from running, allowing the website to load multiple
                            elements at once and allow user interaction before the site has finished loading.
                            <br/>
                            <br/>
                        </dd>
                        <dt><strong>REST API and Single Page Application:</strong></dt>
                        <dd>
                            This website is a <strong>single page application</strong>, meaning
                            that its HTML, CSS, and JavaScript is downloaded only once, which eliminates the need for the
                            browser to refresh the entire page when navigating the site. &#40;Watch the tab bar
                            when using the site navigation, you'll see that the browser does not refresh.&#41;
                            The Representational State Transfer <strong>&#40;REST&#41; API</strong> is being
                            used to provide specifications for how this website is to operate. To summarize,
                            it manages collections of resources, exposes collections and resources to the client
                            using unique URLs, supports CRUD &#40;Create, Retrieve, Update, Delete&#41; operations,
                            keeps the server stateless &#40;cannot rely on previous client request information&#41;,
                            and enables access of route parameters directly from the site URL.
                        </dd>
                    </dl>
                </p>
            </article>
        </>
    )
}
export default HomePage;