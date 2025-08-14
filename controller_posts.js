import { db } from "../db.js"
import jwt from "jsonwebtoken"

export const getPosts = (req,res)=>{
   const q = req.query.cat? "SELECT * FROM posts WHERE cat=?" : "SELECT * FROM posts";
   db.query(q,[req.query.cat],(err,data)=>{
    if(err) return res.send(err);

    return res.status(200).json(data);
   })
};

export const getPost = (req, res) => {
    const q = `
        SELECT 
            p.id,
            username, 
            title, 
            \`desc\`, 
            p.img, 
            u.img AS userImage, 
            cat
        FROM users u 
        JOIN posts p ON u.id = p.u_id 
        WHERE p.id = ?
    `;
    
    db.query(q, [req.params.id], (err, data) => {
        if(err) {
            console.error("Database error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error",
                error: err.sqlMessage
            });
        }
        
        if(data.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }
        
        return res.status(200).json(data[0]);
    });
};


export const addPost = (req, res) => {
    const token = req.cookies.access_token;
    if (!token) return res.status(401).json({ error: "Not authenticated!" });

    jwt.verify(token, "jwtkey", (err, userInfo) => {
        if (err) return res.status(403).json({ error: "Invalid or expired token" });

        // Input validation
        const { title, desc, img, cat } = req.body;
        if (!title || !desc || !cat) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const q = "INSERT INTO posts (`title`, `desc`, `img`, `cat`, `u_id`) VALUES (?)";
        const values = [
            title,
            desc,
            img || null,  // Handle cases where img might be undefined
            cat,
            userInfo.id
        ];

        db.query(q, [values], (err, data) => {
            if (err) {
                console.error("Database error:", err);
                return res.status(500).json({ error: "Failed to create post" });
            }
            
            return res.status(201).json({ 
                message: "Post created successfully",
                postId: data.insertId  // Return the ID of the new post
            });
        });
    });
};
export const deletePost = (req,res)=>{
   const token = req.cookies.access_token
   if(!token) return res.status(401).json("not authenticated!")
    jwt.verify(token, "jwtkey",(err,userInfo)=>{
        if(err) return res.status(403).json("Token is not valid!")
        const postId = req.params.id
        const q = "DELETE FROM posts WHERE `id` =? AND u_id = ? "
        db.query(q,[postId, userInfo.id], (err,data)=>{
            if(err) return res.status(403).json("you can delete only your post!")
            return res.json("post has been deleted");
        })
})

};
export const updatePost = (req, res) => {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "jwtkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid");

    const postId = req.params.id;  // Fixed param name (was `Id`)
    const q = "UPDATE posts SET `title`=?, `desc`=?, `cat`=?, `img`=? WHERE `id`=? AND `u_id`=?";  // Added missing SET

    db.query(q, [
      req.body.title,
      req.body.desc,
      req.body.cat,
      req.body.img,
      postId,
      userInfo.id
    ], (err, data) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json(err);
      }
      return res.json("Post has been updated!");
    });
  });
};