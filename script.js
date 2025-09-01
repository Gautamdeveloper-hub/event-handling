     document.querySelector(".child").addEventListener("click",()=>{
            alert("child was clicked")

        })
          document.querySelector(".childContainer").addEventListener("click",()=>{
            alert("childContainer was clicked")

        })
        document.querySelector(".container").addEventListener("click",()=>{
            alert("container was clicked");
        })
        
        function getRandomColor(){
            let val1 = Math.ceil(0 +Math.Random()*255);
            let val2 = Math.ceil(0 +Math.Random()*255);
            let val3 = Math.ceil(0 +Math.Random()*255);
            return `rgb (${val1},${val2}, ${val3} )`
        }
      let a = setInterval( ()=>{
            document.querySelector(".childContainer").style.background ="red"

        } ,2000);

        console.log(a);
         let b= setTimeout( ()=>{
            document.querySelector(".childContainer").style.background ="red"

        } ,1000);

console(b);