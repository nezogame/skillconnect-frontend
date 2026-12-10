import {useEffect, useState} from "react";
import type {UserProfile} from "../api/userService";
import {getMyProfile} from "../api/userService";

function DashboardPage() {
    const [profile, setProfile] = useState<UserProfile | null>(null);

    useEffect(() => {
        getMyProfile()
            .then(setProfile)
            .catch(console.error);
    }, []);

    if (!profile) {
        return <p>Loading profile...</p>;
    }

    return (
        <div>
            <h1>Welcome, {profile.name}!</h1>
            <p>{profile.id}</p>
            <p>{profile.roles}</p>
        </div>
    );
}

export default DashboardPage;
