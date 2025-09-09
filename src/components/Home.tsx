import { Link, useNavigate } from "react-router-dom"

const Home: React.FC = () => {
    const navigate = useNavigate();

    const goToAbout = () =>{
        navigate("/about");
    }

  return (
    <section>
      <h2>Home Page</h2>
      <ul>
        <li>
          <Link to="/product/1">Producto 1</Link>
        </li>
        <li>
          <Link to="/product/2">Producto 2</Link>
        </li>
      </ul>
      <button onClick={goToAbout}>A por About</button>
    </section>
  );
};

export default Home;
