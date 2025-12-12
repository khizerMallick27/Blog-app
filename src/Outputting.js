
import { useEffect, useState } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

// const Outputting = () => {
//     const [blogs, setBlogs] = useState([
//     {title :'My new website', body: 'lorem ipsum...', author:' mario ', id:1},
//     {title :'welcome party', body: 'lorem ipsum...', author:' yoshi', id:2},
//     {title :'Web dev top tipes', body: 'lorem ipsum...', author:' mario', id:3}
//     ]);

//     const handleDelete =(id)=>{
//          const newBlogs =blogs.filter((blog)=>blog.id !== id);  // it doesn't change real data
//         setBlogs(newBlogs);
//    };

//     const [newName,setNewName] = useState('mario');

    

//     useEffect(()=>{
//         console.log('UseEffect ran');
//         // console.log(blogs);
//         console.log(newName);
//     },[newName])

//     return ( 
//         <div className="Outputting">
//             <BlogList blogs={blogs} title="ALl blogs!" handleDelete={handleDelete}/>
//             {/* <BlogList blogs={blogs.filter((blog)=>blog.author==="mario")} title="Mario blogs"/> */}
//             <button onClick={()=>setNewName('Luigi')}>Change name</button>
//             <p>{newName}</p>

//             {/* {blogs.map((blog)=>(
//                 <div className="blog-preview" key={blog.id}>
//                     <h2>{blog.title}</h2>
//                     <p>Written by{blog.author}</p>
//                 </div>
//             ))} */}

//         </div>
//      );
// }
// export default Outputting;

// Fetching
const Outputting = () => {
    const {data: blogs , isPending, error} = useFetch('http://localhost:8000/blogs');
//     const [blogs, setBlogs] = useState(null);
//     const [isPending,setisPending]= useState(true);
//     const [error,setError]=useState(null);

// //     const handleDelete =(id)=>{
// //          const newBlogs =blogs.filter((blog)=>blog.id !== id);  // it doesn't change real data
// //         setBlogs(newBlogs);
// //    };
//     useEffect(()=>{
//        setTimeout(()=>{
//          fetch('http://localhost:8000/blogss')
//         .then(res=>{
//             if(!res.ok){
//                 throw Error("could not fetch data for that resource")
//             }
//             console.log(res);

//             return res.json();
//         }).then(data=>{
//             // console.log(data);
//             setBlogs(data);
//             setisPending(false);
//             setError(null);
//         })
//         .catch((err)=>{
//             setisPending(false);
//             setError(err.message);
//         })
//        },1000);
//     },[]);

    return ( 
        <div className="Outputting">
            {error && <div>{error}</div>}
            {isPending && <div>... Loading</div>}
            {blogs && <BlogList blogs={blogs} title="ALL blogs!"/>}

        </div>
     );
}
export default Outputting;

  




