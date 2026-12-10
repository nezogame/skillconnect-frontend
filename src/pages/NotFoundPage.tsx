import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <main className="container">
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for doesn't exist.</p>

            <Link to="/">Return home</Link>
        </main>
    );
}

export default NotFoundPage;