import keycloak from "../keycloak.ts";

function LoginPage() {
    return (
        <main className="container">
            <div className="actions">
                <button onClick={() => keycloak.login()}>
                    Log in
                </button>

                <button onClick={() => keycloak.register()}>
                    Register
                </button>
            </div>
        </main>
    );
}

export default LoginPage