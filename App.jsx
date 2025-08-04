import "./app.css";


function App() {
  return (
    <div>
      <div className="banner">
        <div className="header">
          <div className="logo">
            <img src="./img-removebg-preview.png" alt="" />
          </div>

          <ul>
            <li>
              <a href="http://localhost:5173/">
                Home
              </a>
            </li>
            <li>
              <a href="https://www.pexels.com/search/black%20desktop%20wallpaper/">
                Experience
              </a>
            </li>
            <li>
              <a href="https://www.pexels.com/search/black%20desktop%20wallpaper/">
                Blog
              </a>
            </li>
            <li>
              <a href="https://www.pexels.com/search/black%20desktop%20wallpaper/">
                About Us
              </a>
            </li>
          </ul>
        </div>

        <div className="content">
          <h1>Portfolio</h1>
          <p>
            Full stack developers | HTML | React JS | MongoDB | Express JS |
            Node.JS | frontend developer | backend developer | Canva expert |
            social media manager.
            <br />
            DM for collaboration
          </p>

          <button>My Projects</button>
          <button>Learn More</button>
        </div>
      </div>
    </div>
  );
}

export default App;
