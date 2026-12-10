import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:8010",
    realm: "SkillConnect",
    clientId: "skillconnect-frontend",
});

export default keycloak;