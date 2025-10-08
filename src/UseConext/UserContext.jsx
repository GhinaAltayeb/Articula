/* eslint-disable no-unused-vars */
import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const stored = sessionStorage.getItem('user') || localStorage.getItem('user')
        return stored ? JSON.parse(stored) : null
    })

    const fetchUserData = async (id, token) => {
        try {
            const csrf_token = await fetchCSRFToken();
            const response = await fetch(`https://tamkeen-dev.com/api/user/${id}?_format=json`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Basic ${token}`,
                    'X-CSRF-Token': csrf_token,
                },
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const data = await response.json()
            // console.log("API response data:", data)

            const userImage = data.user_picture?.[0]?.url || null
            // console.log("Extracted user image:", userImage)

            return userImage
        } catch (err) {
            console.error("Error in fetchUserData:", err.message)
            return null;
        }
    }
    const updateImage = async()=>{
        const image= await fetchUserData()
        setUser({...user,userImage:image})
    }

    const login = async (userData) => {
        try {
            const userImage = await fetchUserData(userData.id, userData.token)
            const completeUserData = {
                ...userData,
                userImage: userImage
            }
            setUser(completeUserData)
            if (userData.rememberMe) {
                localStorage.setItem('user', JSON.stringify(completeUserData))
            }
            else {
                sessionStorage.setItem('user', JSON.stringify(completeUserData))
            }

            // console.log(userImage)
            // sessionStorage.setItem('user', JSON.stringify({
            //     ...userData,
            //     userImage: userImage
            // }))
            // console.log(userImage)
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    }

    const logout = () => {
        setUser(null);
        sessionStorage.removeItem('user');
    }

    const fetchCSRFToken = () => {
        return fetch(`https://tamkeen-dev.com/api/session/token?_format=json`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(serverError => {
                        throw new Error(serverError.message);
                    });
                }
                return response.text();
            })
            .then(data => {
                // console.log("CSRF token:", data);
                setUser(prev => ({ ...prev, csrf_token: data }));
                return data;
            })
            .catch(err => {
                console.error("CSRF token fetch error:", err.message);
            })
            .finally(() => {
                console.log("CSRF token fetch ended");
            });
    }
    return (
        <UserContext.Provider value={{ user, setUser, login, logout, fetchCSRFToken }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
