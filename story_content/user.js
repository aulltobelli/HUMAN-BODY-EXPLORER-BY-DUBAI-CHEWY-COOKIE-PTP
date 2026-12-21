function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5cDdBAgOnEL":
        Script1();
        break;
  }
}

function Script1()
{
  if (!window.backsound) {
    
window.backsound = new Audio("backsound.mp3");
    window.backsound.volume = 0.15;
    
window.backsound.loop = false;

    

window.backsound.play().catch(function () {
        document.addEventListener("click", function () {
            window.backsound.play().catch(function () {});
    
 }, { once: true });
   
 });

}
}

