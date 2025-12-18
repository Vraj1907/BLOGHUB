import React, { useState, useEffect } from 'react'
import { comments_data } from '../../assets/assets';
import CommentTableItem from '../../components/admin/CommentTableItem';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Comments = () => {

  const [comments, setComments] = useState([])
  const [filter, setFilter] = useState([]);

  const {axios} = useAppContext();
  const fetchComments = async () => {
 try{
    const{data} = await axios.get('/api/admin/comments');
    data.success ? setComments(data.comments) : toast.error(data.message)
 }
 catch(error){
    toast.error(error.message)
 }
   
  }

  useEffect(() => {
    fetchComments();
  }, [])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:p1-16 bg-blue-50/50'>

      <div className='flex justify-between items-center max-w-3xl'>
        <h1>Comments</h1>

        <div className='flex gap-4'>

          <button onClick={() => setFilter('Approved')}
            className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs 
          ${filter === 'Approved' ? 'text-primary' : 'text-gray-700'}`}>Approved</button>

          <button onClick={() => setFilter('Not Approved')}
            className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs 
          ${filter === 'Not Approved' ? 'text-primary' : 'text-gray-700'}`}>Not Approved</button>

        </div>
      </div>

      <div className='relative h-4/5 max-w-3xl overflow-x-auto mt-4 bg-white shadow rounded-lg scrollbar-hide'>

        <table className='w-full text-sm text-gray-500'>

          <thead className='text-xs text-gray-700 text-left uppercase'>
            <tr>
            <th scope='col' className='px-6 py-3'>BLOG TITLE & COMMENT  </th>
            <th scope='col' className='px-6 py-3 max-sm:hidden'>DATE</th>
            <th scope='col' className='px-6 py-3'>ACTION</th>
              </tr>
          </thead>
          <tbody>
            {
              // If user clicks "Approved" button: filter === 'Approved' → show only comments where isApproved === true
              comments.filter((comment)=>{
                if(filter === 'Approved') return comment.isApproved === true;
                return comment.isApproved === false;
                
// key={comment._id} – unique React identifier for list rendering
// comment={comment} – pass the comment object (blog, name, content, isApproved, createdAt)                
              }).map((comment,index)=>

                  <CommentTableItem key={comment._id} comment={comment} fetchComments ={fetchComments} index={index+1}/>
              )
            }
          </tbody>
        
        </table>

      </div>
    </div>
  )
}

export default Comments