 let radius=document.getElementById("radius")
 let radiusValue;
let volume=document.getElementById("volume")

function volume_sphere(e) {
    //Write your code here
	e.preventDefault();
   radiusValue=Number(radius.value)
	if(isNaN(radiusValue) || radiusValue<0){
		volume.value="NaN"
	}else{
	volume.value=((4/3)*(22/7)*radiusValue*radiusValue*radiusValue).toFixed(4)	
} 
}

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
