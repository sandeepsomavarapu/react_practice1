const FunctionalDemo = () => {
    let count=0;

   function increment(){
    count++
    console.log(count)
   } 
   
  return (
    <div>
      <h2>count : {count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  )
}

export default FunctionalDemo

