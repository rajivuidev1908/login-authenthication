import { useEffect, useState } from "react";

const Profile = () => {
    const token = localStorage.getItem("token");
    console.log("Token from localStorage:", token);

    const [userData, setUserData] = useState();
    
    const getProfileData = async () => {
        try {
            const res = await fetch("https://api.escuelajs.co/api/v1/auth/profile", {   
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await res.json();
            setUserData(data);
            console.log("Profile Data:", data);
        } catch (error) {
            console.log("Error fetching profile data:", error);
        }
    }   
    useEffect(() => {
        getProfileData();
    }, []);

    return (
        <>
            {userData && (
                <div>
                    <p>Name : {userData?.name || "N/A"}</p>
                    <p>Email : {userData?.email || "N/A"} </p>
                    <p>Role : {userData?.role || "N/A"}</p>
                    <p><img src={userData?.avatar || "N/A"} alt="avatar" /></p>
                </div>
            )}
        </>
    )
}
export default Profile;