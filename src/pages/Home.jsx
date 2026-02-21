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
        loading?<Spinner/>:( 
        posts.length>0?(posts.map((card)=>{
        return <Product key={card.id} card={card}></Product>
       })):(
        <div>No Post Yet</div>
        )
       
       )
        }
       
    </div>
  )
}

export default Home