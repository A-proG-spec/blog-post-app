import React, { useState } from 'react';
import './style.css';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

function Write() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState(state?.title || "");
  const [content, setContent] = useState(state?.desc || "");
  const [file, setFile] = useState(null);
  const [cat, setCat] = useState(state?.cat || "");

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://localhost:8000/api/upload", formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      withCredentials: true
    });
    return res.data;
  };

  const format = (command, value = null) => {
    document.execCommand(command, false, value);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const imgUrl = file ? await upload() : state?.img || "";
    
    const response = state 
      ? await axios.put(`http://localhost:8000/api/posts/${state.id}`, {
          title,
          desc: content,
          cat,
          img: imgUrl
        }, {
          withCredentials: true  // ← CRITICAL
        })
      : await axios.post(`http://localhost:8000/api/posts/`, {
          title,
          desc: content,
          cat,
          img: imgUrl
        }, {
          withCredentials: true  // ← CRITICAL
        });

    console.log("Server response:", response.data);
    navigate("/");
  } catch (err) {
    console.error("Full error:", err);
    alert(`Error: ${err.response?.data?.error || err.message}`);
  }
};

  return (
    <main className="write">
      <div className="write-container glass">
        <h2>{state ? 'Edit Post' : 'Create New Post'}</h2>

        <input 
          type="text" 
          id="title" 
          value={title} 
          placeholder="Enter your blog title..." 
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="row">
          <input 
            type="file" 
            id="imageUpload" 
            accept="image/*" 
            onChange={(e) => setFile(e.target.files[0])} 
          />
          <select 
            id="category"  
            value={cat} 
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="">Category</option>
            <option value="art">Art</option>
            <option value="science">Science</option>
            <option value="technology">Technology</option>
            <option value="cinema">Cinema</option>
            <option value="design">Design</option>
            <option value="food">Food</option>
          </select>
        </div>

        <div className="toolbar">
          <button type="button" onClick={() => format('bold')}><b>B</b></button>
          <button type="button" onClick={() => format('italic')}><i>I</i></button>
          <button type="button" onClick={() => format('underline')}><u>U</u></button>
          <button type="button" onClick={() => format('insertOrderedList')}>OL</button>
          <button type="button" onClick={() => format('insertUnorderedList')}>UL</button>
          <button type="button" onClick={() => format('justifyLeft')}>Left</button>
          <button type="button" onClick={() => format('justifyCenter')}>Center</button>
          <button type="button" onClick={() => format('justifyRight')}>Right</button>
          <button type="button" onClick={() => format('removeFormat')}>Clear</button>
        </div>

        <div 
          id="editor" 
          contentEditable="true" 
          className="editor" 
          placeholder="Write your blog here..."
          onInput={(e) => setContent(e.currentTarget.innerHTML)}
          dangerouslySetInnerHTML={{ __html: content }}
        ></div>

        <button id="submitBtn" onClick={handleSubmit}>
          {state ? 'Update' : 'Publish'}
        </button>
      </div>
    </main>
  );
}

export default Write;