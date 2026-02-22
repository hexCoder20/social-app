import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { setPosts, addPosts, likePost } from '../redux/slices/feedSlice';
import { logoutUser } from '../redux/slices/authSlice';

function Home() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);
    const posts = useSelector((state) => state.feed.posts);

    useEffect(() => {
        const postRef = collection(db, 'posts');
        const q = query(postRef, orderBy('timestamp', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const postData = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            dispatch(setPosts(postData))
        })
        return () => unsubscribe();
    }, [dispatch]);

    const sendPost = async (e) => {
        e.preventDefault();

        if (!input.trim()) return;

        try {
            const docRef = await addDoc(collection(db, 'posts'), {
                text: input,
                userEmail: user.email,
                timestamp: serverTimestamp(),
                likes: 0
            });

            // dispatch(addPosts({
            //     id:docRef.id,
            //     text:input,
            //     userEmail:user.email,
            //     timestamp:new Date(),
            //     likes:0
            // }))
            setInput('');
        } catch (error) {
            console.log('Error Posting', error);
        }
    }

    const handleLike = async (postId) => {
        // For this demo, we only update the local Redux state (Optimistic)
        // In a real app, you would also update Firestore here
        const post = posts.find((p) => p.id === postId);
        if (!post) return;

        const newLikes = (post.likes || 0) + 1;

        // 2. Update the UI immediately (Optimistic)
        dispatch(likePost(postId));

        // 3. Save to Firebase (The "Boss")
        try {
            const postRef = doc(db, 'posts', postId);
            await updateDoc(postRef, {
                likes: newLikes
            });
        } catch (error) {
            console.error("Error updating likes:", error);
        }
    };

    return (
        <div className="home-container">
            <header className="home-header">
                <h2>Social Feed</h2>
                <button onClick={() => dispatch(logoutUser())} className="logout-btn">Logout</button>
            </header>

            {/* Create Post Box */}
            <div className="create-post">
                <form onSubmit={sendPost}>
                    <input
                        type="text"
                        placeholder="What's on your mind?"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit">Post</button>
                </form>
            </div>

            {/* Feed */}
            <div className="feed">
                {posts.map((post) => (
                    <div key={post.id} className="post-card">
                        <div className="post-header">
                            <span className="user-email">{post.userEmail}</span>
                            <span className="timestamp">
                                {post.timestamp ? new Date(post.timestamp.seconds * 1000).toLocaleTimeString() : 'Just now'}
                            </span>
                        </div>
                        <div className="post-content">
                            <p>{post.text}</p>
                        </div>
                        <div className="post-footer">
                            <button onClick={() => handleLike(post.id)}>❤️ {post.likes} Likes</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
