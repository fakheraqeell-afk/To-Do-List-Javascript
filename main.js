var myInput = document.getElementById('myInput')
var mybtn = document.getElementById('mybtn')
var myList =  document.getElementById('myList')

var data = [
    
]

function draw(myData){
    myList.innerHTML = ""
    myData.map((item) => {
        myList.innerHTML += ` ${item.value}  <i style="cursor: pointer;" onclick= {Delete(${item.id})} class="fa fa-trash-o" style="font-size:15px"></i></br> `
        
    })
    
}
draw(data)

const Add = () =>{
    if(myInput.value == ""){
        alert('Enter an Item')
    }else{
        if(data.length == 0){
            var lastId = 0
        }else{
            var lastId = data[data.length - 1].id
        }

        const newItem = {id : lastId + 1 , value : myInput.value}
        data.push(newItem)
        draw(data)
        myInput.value = ''
    }
    
}
mybtn.addEventListener('click' , Add)



function Delete(id){
    
    var index = data.map((item) => {
        return item.id
    }).indexOf(id)

    data.splice(index, 1)
    draw(data)
}