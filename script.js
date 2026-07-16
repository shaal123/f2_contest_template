/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

// 1. Print Developers using map()
function PrintDeveloperbyMap() {
  const developers = arr
    .map((emp) => (emp.profession === "developer" ? emp : null))
    .filter((emp) => emp !== null);

  console.log(developers);
}

// 2. Print Developers using forEach()
function PrintDeveloperbyForEach() {
  const developers = [];

  arr.forEach((emp) => {
    if (emp.profession === "developer") {
      developers.push(emp);
    }
  });

  console.log(developers);
}

// 3. Add a new employee object to the array
function addData() {
  arr.push({ id: 4, name: "susan", age: "20", profession: "intern" });
  console.log(arr);
}

// 4. Remove the admin object using filter()
function removeAdmin() {
  arr = arr.filter((emp) => emp.profession !== "admin");
  console.log(arr);
}

// 5. Create a new array, concatenate with existing array using concat()
function concatenateArray() {
  const newArr = [
    { id: 5, name: "raj", age: "35", profession: "manager" },
    { id: 6, name: "priya", age: "22", profession: "designer" },
    { id: 7, name: "vikram", age: "27", profession: "developer" },
  ];

  const combinedArray = arr.concat(newArr);
  console.log(combinedArray);
}