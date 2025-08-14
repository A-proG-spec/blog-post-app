import React, { useContext, useEffect, useState } from 'react'
import './style.css'
import { useLocation, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import moment from "moment"
import { AuthContext } from '../context/authContext';

function Single() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const location = useLocation()
    const postId = location.pathname.split("/")[2]
    const { currentUser } = useContext(AuthContext)
    const navigate = useNavigate()
  


    useEffect(()=>{
      const fetchData = async () =>{
        try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8000/api/posts/${postId}`);
        setPost(res.data);
        } catch (err) {
        setError(err.response?.data || "Failed to load post");
        console.error(err);
      } finally {
        setLoading(false);
      }
      };
      fetchData();
    },[postId]);
     if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`http://localhost:8000/api/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        withCredentials: true,
      });
      
      console.log("Post deleted:", res.data);
      navigate("/");
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to delete post");
    }
  };

    const getText = (html) => {
    const doc = new DOMParser().parseFromString(html, "text/html")
    return doc.body.textContent
  }
  return (
    <>
  <main className="single">
    <section className="content">
      <img src={`../uploads/${post.img}`} alt="Post banner" className="image" />

      <div className="user">
        <div className="info">
          <span className="author">{post.username}</span>
          <span className="date">Posted {moment(post.date).fromNow()} </span><br/>
{ currentUser?.username === post.username && (
  <div>
    <Link to={`/write?edit=${post.id}`} state={post} className="btn logout">Edit</Link>
    <span className="btn logout" onClick={handleDelete}>Delete</span>
  </div>
)}

        </div>
      </div>

     <div>
      <h1>{post.title}</h1>
      <p>{getText(post.desc)}</p>
     </div>
    </section>
    {/* <aside className="menu">
      <h1>{post.title}</h1>
        <div className="post">
          <img src="" alt=""/>
          <h2>Post Title</h2>
          <button to={`/post/${post.id}`}>Read More</button>
        </div>
    </aside>  */}
  </main>


    </>
  )
}

export default Single