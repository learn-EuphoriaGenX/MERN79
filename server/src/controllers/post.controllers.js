let PostModel = require('../models/Post.model')


module.exports.createPost = async (req, res) => {
    let { title, description, image } = req.body;
    try {
        let newPost = await PostModel.create({
            title,
            description,
            image,
            user: req.user.id
        })
        return res.status(201).json({
            success: true,
            message: "post created successfully",
            post: newPost
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Internal Server Error"
        })
    }
}

module.exports.allPosts = async (req, res) => {
    try {
        let allPosts = await PostModel.find()
        return res.status(200).json({
            success: true,
            message: "All posts fetched successfully",
            posts: allPosts
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Internal Server Error"
        })
    }
}

module.exports.postById = async (req, res) => {

    let id = req.params.id; // wait
    try {
        let post = await PostModel.findById(id);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Post fetched successfully",
            post: post
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Internal Server Error"
        })
    }


}

module.exports.updatePost = async (req, res) => {

    let id = req.params.id
    try {
        let post = await PostModel.findByIdAndUpdate(id, req.body, { new: true })

        if (!post) {
            return res.json({ message: "Post Not Found", status: 404 })
        }
        return res.json({ message: "Post Updated Successfully", status: 200, post })
    } catch (error) {
        return res.json({ message: "Internal Server Error: [updateProfile]", status: 500 })
    }

}

module.exports.deletePost = async (req, res) => {
    let id = req.params.id
    try {
        let post = await PostModel.findByIdAndDelete(id)
        if (!post) {
            return res.json({ message: "Post Not Found", status: 404 })
        }
        return res.json({ message: "Post Deleted Successfully", status: 200, post })
    } catch (error) {
        return res.json({ message: "Internal Server Error: [deletePost]", status: 500 })
    }
}

