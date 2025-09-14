const handleAddToStorage = () => {
  const name = document.getElementById("name").value;
  const id = document.getElementById("id").value;

  const data = { id, name };
  //console.log(data)
  localStorage.setItem(id, JSON.stringify(data)); //object/ array takle takhe json.stringify korthe hobhe 
  //localStorage.setItem(email, name);
}

const storedItem = localStorage.getItem("123")
//console.log(JSON.parse(storedItem))

const handleClear = () => {
  localStorage.clear();
}

