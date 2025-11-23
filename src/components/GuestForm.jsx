// src/components/GuestForm.jsx
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function GuestForm({ onSent }) {
    const [username, setUsername] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim() || !message.trim()) return alert("Fill the inputs!");

        setLoading(true);
        try {
            // simpan ke koleksi 'guestbook'
            await addDoc(collection(db, "guestbook"), {
                username: username.trim(),
                message: message.trim(),
                createdAt: serverTimestamp()
            });
            setUsername("");
            setMessage("");
            if (onSent) onSent();
        } catch (err) {
            console.error("Error leaving mark!:", err);
            alert("Failed to send mark. Check console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-[#202020] h-screen w-full flex flex-col gap-7 items-center justify-center p-2">
            <div>
                <h1 className="md:text-3xl font-bold text-white">Leave Your Marks Here</h1>
            </div>
            <div className="bg-gray-100 md:w-1/4 p-4 w-full rounded-md flex flex-col gap-2">
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    maxLength={40}
                    className="border-gray-300 text-sm border py-2 px-4 outline-0 rounded-md"
                />
                <textarea
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={500}
                    className="border-gray-300 text-sm border py-2 px-4 outline-0 rounded-md"
                />
                <button type="submit" className="border border-[#202020] bg-[#202020] text-white rounded-md px-4 py-2 font-medium hover:cursor-pointer hover:bg-white hover:text-[#202020] transition-all duration-200" disabled={loading}>
                    {loading ? "Sending..." : "Sent!"}
                </button>
            </div>
        </form>
    );
}

