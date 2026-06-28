import { useState } from "react";
import toast from "react-hot-toast";

const Create = () => {
    const [data, setData] = useState({
        title: "",
        description: "",
        imgUrl: "",
        category: "",
        tags: "",
    });


    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.title.trim() ||
            !data.description.trim() ||
            !data.imgUrl.trim() ||
            !data.category.trim() ||
            !data.tags.trim()
        ) {
            toast.error("Please fill all fields", {
                position: "bottom-right",
            });
            return;
        }



        console.log(blog);

        toast.success("Blog Created Successfully!", {
            position: "bottom-right",
        });

        setData({
            title: "",
            description: "",
            imgUrl: "",
            category: "",
            tags: "",
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-3xl">
                <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">

                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        Create New Blog
                    </h1>

                    <p className="text-center text-gray-500 mb-8">
                        Fill in the details below to publish your blog.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Blog Title */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Blog Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={data.title}
                                onChange={(e) => setData({ ...data, title: e.target.value })}
                                placeholder="Enter blog title"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Description
                            </label>

                            <textarea
                                rows="6"
                                name="description"
                                value={data.description}
                                onChange={(e) => setData({ ...data, description: e.target.value })}
                                placeholder="Write your blog description..."
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Image URL
                            </label>

                            <input
                                type="text"
                                name="imgUrl"
                                value={data.imgUrl}
                                onChange={(e) => setData({ ...data, imgUrl: e.target.value })}
                                placeholder="https://example.com/image.jpg"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Category
                            </label>

                            <select
                                name="category"
                                value={data.category}
                                onChange={(e) => setData({ ...data, category: e.target.value })}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            >
                                <option value="">Select Category</option>
                                <option value="Technology">Technology</option>
                                <option value="Programming">Programming</option>
                                <option value="AI">AI</option>
                                <option value="Business">Business</option>
                                <option value="Health">Health</option>
                                <option value="Lifestyle">Lifestyle</option>
                                <option value="Education">Education</option>
                            </select>
                        </div>

                        {/* Tags */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Tags
                            </label>

                            <input
                                type="text"
                                name="tags"
                                value={data.tags}
                                onChange={(e) => setData({ ...data, tags: e.target.value })}
                                placeholder="react, javascript, nodejs"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
                            />

                            <p className="text-sm text-gray-500 mt-1">
                                Separate tags with commas.
                            </p>
                        </div>

                        {/* Image Preview */}
                        {data.imgUrl && (
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">
                                    Image Preview
                                </label>

                                <img
                                    src={data.imgUrl}
                                    alt="Preview"
                                    className="w-full h-72 object-cover rounded-2xl border"
                                />
                            </div>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 rounded-xl transition duration-300 shadow-lg hover:shadow-xl"
                        >
                            Create Blog
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Create;