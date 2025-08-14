import React, { useEffect, useState } from 'react'
import './style.css'
import { Link, useLocation } from "react-router-dom";
import axios from 'axios';


function Home() {
  const [posts, setPosts] = useState([])

  const cat  = useLocation().search

  useEffect(()=>{
    const fetchData = async () =>{
      try {
        const res = await axios.get(`http://localhost:8000/api/posts${cat}`);
        setPosts(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [cat]);

  const getText = (html) => {
    const doc = new DOMParser().parseFromString(html, "text/html")
    return doc.body.textContent
  }
  return (
    <>
<main className="home">
  <section className="posts">
{posts.map((post)=>(
  <div className="post" key={post.id}>
      <div className="img">
        <img  src={`./uploads/${post.img}`} alt="" />
      </div>
      <div className="content">
        <h2><Link to={`/post/${post.id}`}  ><h1>{post.title}</h1></Link></h2>
        <p>{getText(post.desc)}</p>
        <Link to={`/post/${post.id}`} className="read-more-btn">Read More</Link>
      </div>
    </div>
))}
  </section>
</main>
    </>
  )
}

export default Home