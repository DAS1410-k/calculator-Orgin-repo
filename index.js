const display=document.getElementById("display") 

function appendtodisplay(input)
{
 display.value +=input
}
function calculation(){

    try{
        display.value=eval(display.value)
    }
    catch(error){
        display.value="ERROR"
    }
}

function $clear()
{
    display.value=""
}
