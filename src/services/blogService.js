import api from "./api"

export const getAllBlogs=async()=>{
    const response=await api.get("/Blog/getAllBlog");
    return response.data;
}


export const getBlogBySlug = async (slug) => {
  const response = await api.get(`/Blog/getOneBlog/${slug}`);
  return response.data;
};
