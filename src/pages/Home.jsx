import { useEffect ,useState} from "react";
import Product from '../component/Product'
import Spinner from "../component/Spinner";
const Home = () => {
 
const API_URL='https://fakestoreapi.com/products';
const [posts,setPosts]=useState([]);
const [loading,setLoading]=useState(false);

    async function fetchData(){
        setLoading(true);
        try{
           const data= await fetch(API_URL);
           const jsonData= await data.json();
        
           setPosts(jsonData);
        }
        catch(e){
            console.log("something wents wrong");

        }
        setLoading(false);

    }

    console.log(posts);
    useEffect(()=>{
         fetchData();

    },[]);
 
  return (
    <div>
       {
        loading?<Spinner/>:( <div className="grid grid-cols-4 max-w-6xl mx-auto space-y-10 space-x-5 min-h-[80vh]">
          { 
           posts.length>0?(posts.map((card)=>{
        return <Product key={card.id} card={card}></Product>
       })):(
        <div className="flex justify-center items-center">
             <div>
              No Data Found
            </div>
        </div>
        )
          }
         </div>  
       )
       
       
        }
       
    </div>
  )
}

export default Home