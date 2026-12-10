import {useNavigate} from "react-router-dom";

function HomePage() {
    let navigate = useNavigate();
    return (
        <main className="container">
            <h1>Welcome to SkillConnect</h1>

            <p>
                Find trusted local service providers
                or offer your own services.
            </p>

            <div className="actions">
                <button onClick={() => {
                    console.log(
                        "log click"
                    )
                    navigate("/dashboard")}}>
                    Dashboard
                </button>
            </div>

        </main>
    );
}

export default HomePage;