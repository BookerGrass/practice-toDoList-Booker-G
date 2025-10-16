const list = [
  "Learn React",
  "Build a project",
  "Read documentation"
];


function ToDoList() {
   return (
       <div id="list">
        <ul>
          <li>{list[0]}</li>
          <li>{list[1]}</li>
          <li>{list[2]}</li>
        </ul>
       </div>
   );
}


export default ToDoList;


// add this to an unordered list