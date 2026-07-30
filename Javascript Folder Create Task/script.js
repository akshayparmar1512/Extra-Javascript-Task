let addFolderbtn = document.getElementById("add-folder-btn");
const myModal = new bootstrap.Modal(document.getElementById("myModal"));
const addBtn = document.getElementById("addBtn");

const floderinput = document.getElementById("foldername");
let directories = document.getElementById("directories");

console.log(directories);

addFolderbtn.addEventListener("click", () => {
  myModal.show();
});

let directoryStructure = [];
let currentTargetid = null;
let editId = null;

let storedDirectory = localStorage.getItem("directorylist");
directoryStructure = storedDirectory
  ? JSON.parse(storedDirectory)
  : directoryStructure;

function saveDirectory() {
  localStorage.setItem("directorylist", JSON.stringify(directoryStructure));
}

function addFolder(foldername) {
  if (foldername == "") {
    alert("Please Enter Folder Name");
    return;
  }

  let folderObject = {
    id: Date.now(),
    name: foldername,
    children: [],
  };
  directoryStructure.push(folderObject);
  saveDirectory();
  createMainFolder(directoryStructure, directories);
}

function findTargetedFolder(targetId, directoryStructure) {
  for (let i = 0; i < directoryStructure.length; i++) {
    let folder = directoryStructure[i];

    if (folder.id == targetId) {
      return folder;
    }
    // check for children
    if (folder.children.length > 0) {
      let result = findTargetedFolder(targetId, folder.children);

      if (result) {
        return result;
      }
    }
  }
  return null;
}

function addChildFolder(targetId, childfoldername) {
  let childFolderObject = {
    id: Date.now(),
    name: childfoldername,
    children: [],
  };
  let targetedFolder = findTargetedFolder(targetId, directoryStructure);

  console.log(targetedFolder);
  // find object based on Id
  // target.children.push(childFolderObject)
  // saveDirectory

  targetedFolder.children.push(childFolderObject);
  console.log(targetedFolder);
  saveDirectory();
}

function createMainFolder(directoryStructure, directories) {
  directories.innerHTML = "";
  let ul = document.createElement("ul");

  directoryStructure.forEach((folder) => {
    let li = document.createElement("li");
    let rowdiv = document.createElement("div");
    rowdiv.setAttribute("class", "folderrow");
    let arrowicon = document.createElement("i");
    arrowicon.setAttribute("class", "bi bi-chevron-down");
    let arrowbtn = document.createElement("button");
    arrowbtn.setAttribute("class", "expandbtn");
    let span = document.createElement("span");
    let btndiv = document.createElement("div");
    btndiv.setAttribute("class", "actions");
    let addbtn = document.createElement("button");
    let editbtn = document.createElement("button");
    let deletebtn = document.createElement("button");
    let iconelement1 = document.createElement("i");
    let iconelement2 = document.createElement("i");
    let iconelement3 = document.createElement("i");
    let iconelement4 = document.createElement("i");

    span.setAttribute("class", "foldername");
    iconelement1.setAttribute("class", "bi bi-plus-circle");
    iconelement2.setAttribute("class", "bi bi-pencil-square");
    iconelement3.setAttribute("class", "bi bi-trash");

    iconelement4.setAttribute("class", "bi bi-folder-fill text-warning");
    arrowbtn.append(arrowicon);
    addbtn.append(iconelement1);
    editbtn.append(iconelement2);
    deletebtn.append(iconelement3);

    li.setAttribute("id", `${folder.id}`);
    span.textContent = folder.name;

    btndiv.append(addbtn, editbtn, deletebtn);

    rowdiv.append(arrowbtn, iconelement4, span, btndiv);
    li.append(rowdiv);

    // li.append(addbtn);
    // li.append(editbtn);
    // li.append(deletebtn);

    if (folder.children && folder.children.length > 0) {
      createMainFolder(folder.children, li);
    }

    ul.append(li);

    addbtn.addEventListener("click", (e) => {
      myModal.show();
      currentTargetid = folder.id;
    });

    editbtn.addEventListener("click", () => {
      console.log("edit button clicked");
      editId = folder.id;
      myModal.show();
      floderinput.value = folder.name;
    });
  });

  directories.append(ul);
}

createMainFolder(directoryStructure, directories);

function editFolder(deleteId, foldername) {
  let folder = findTargetedFolder(deleteId, directoryStructure);
  folder.name = foldername;
  saveDirectory();
  createMainFolder(directoryStructure, directories);
}

addBtn.addEventListener("click", () => {
  let foldername = floderinput.value;
  if (currentTargetid) {
    addChildFolder(currentTargetid, foldername);
    currentTargetid = null;
  } else if (editId) {
    editFolder(editId, foldername);
    editId = null;
  } else {
    addFolder(foldername);
  }
  floderinput.value = "";
});
