
import apiClient from "./apiClient";

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    roles: string[];
}

export async function getMyProfile(): Promise<UserProfile> {
    const response = await apiClient.get<UserProfile>("/me");
    return response.data;
}

export async function initializeMyProfile(): Promise<UserProfile> {
    const response = await apiClient.post<UserProfile>("/me");
    return response.data;
}
