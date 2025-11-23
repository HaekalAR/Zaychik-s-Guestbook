// src/components/GuestList.jsx
import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export default function GuestList() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const q = query(collection(db, "guestbook"), orderBy("createdAt", "desc"));
        // realtime listener
        const unsub = onSnapshot(q, (snapshot) => {
            const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setMessages(list);
        }, (err) => {
            console.error("Snapshot error:", err);
        });

        return () => unsub();
    }, []);

    return (
        <div className="min-h-[20vh] w-full md:p-7 flex flex-col justify-center items-center">
            {messages.length === 0 ? (
                <p>There is no mark right now. Be the first!</p>
            ) : (
                <div className="md:w-1/3 w-full p-2 flex flex-col gap-4">
                    {messages.map(msg => (
                        <div key={msg.id} className="p-3 rounded border border-gray-400">
                            <div className="flex items-center gap-2 justify-between text-xs">
                                <strong className="text-white bg-[#202020] pr-3 pl-2 py-1 rounded-r-full">{msg.username}</strong>
                                <small className="text-gray-700 font-medium">
                                    {msg.createdAt?.toDate
                                        ? msg.createdAt.toDate().toLocaleString()
                                        : "—"}
                                </small>
                            </div>
                            <p>{msg.message}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}